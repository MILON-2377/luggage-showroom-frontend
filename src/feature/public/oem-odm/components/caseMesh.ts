// Closed superelliptic shells, separate zipper bands, handles and fittings.
// Each vertex stores model position, projected photo coordinates and surface normal.
export type Point = [number, number, number];
type Face = [number, number, number, number];
export function makeCase(bag: boolean, explorer = false) {
  const vertices: Point[] = [],
    normals: Point[] = [],
    uv: number[] = [],
    faces: Face[] = [];
  const tau = Math.PI * 2;
  const signPow = (v: number, n: number) => Math.sign(v) * Math.abs(v) ** n;
  const center = explorer ? 0 : bag ? -0.31 : -0.05;
  const w = explorer ? 0.505 : bag ? 1.04 : 0.83,
    h = explorer ? 1.16 : bag ? 0.85 : 1.03,
    depth = explorer ? 0.19 : bag ? 0.36 : 0.46;
  // Material indices: photo, body, trim, metal, recessed zipper tape, lining.
  function surface(
    n: number,
    m: number,
    point: (u: number, v: number) => Point,
    mat: number,
    closed = true,
    reverseNormals = false,
  ) {
    const start = vertices.length;
    for (let j = 0; j <= m; j++)
      for (let i = 0; i <= n; i++) {
        const p = point(i / n, j / m);
        vertices.push(p);
        const [x, y] = p;
        const tx = explorer
          ? 400 + (137 * x) / w
          : bag
            ? 752 + (365 * x) / w
            : 402 + (208 * x) / w;
        const ty = explorer
          ? 414 - (324 * y) / h
          : bag
            ? 915 - (311 * (y - center)) / h + (30 * x) / w
            : 398 - (260 * (y - center)) / h;
        const scale = bag ? 1536 : 800;
        uv.push(
          Math.round((ty * 768) / scale) * 768 + Math.round((tx * 768) / scale),
        );
        const d = 0.0001,
          a = i / n,
          b = j / m;
        const left = point(closed ? a - d : Math.max(0, a - d), b),
          right = point(closed ? a + d : Math.min(1, a + d), b);
        const low = point(a, Math.max(0, b - d)),
          high = point(a, Math.min(1, b + d));
        const [ax, ay, az] = right.map((v, k) => v - left[k]),
          [bx, by, bz] = high.map((v, k) => v - low[k]);
        const nx = ay * bz - az * by,
          ny = az * bx - ax * bz,
          nz = ax * by - ay * bx,
          len = Math.hypot(nx, ny, nz) || 1;
        // The rear shell follows the front contour in reverse depth.
        const divisor = explorer && reverseNormals ? -len : len;
        normals.push([nx / divisor, ny / divisor, nz / divisor]);
        if (i && j) {
          const k = vertices.length - 1;
          faces.push(
            [k - n - 2, k - n - 1, k, mat],
            [k - n - 2, k, k - 1, mat],
          );
        }
      }
    return start;
  }
  function contour(u: number, r: number, z: number): Point {
    const t = tau * u;
    if (explorer)
      return [
        w * r * signPow(Math.cos(t), 0.49),
        h * r * signPow(Math.sin(t), 0.49),
        z,
      ];
    const y =
      signPow(Math.sin(t), bag ? 0.54 : Math.sin(t) > 0 ? 0.87 : 0.41) * r;
    const x =
      signPow(Math.cos(t), bag ? 0.54 : Math.sin(t) > 0 ? 0.87 : 0.41) * r;
    return [w * x * (bag ? 1 : 1 - 0.06 * y), center + h * y, z];
  }
  for (const side of [1, -1]) {
    surface(
      88,
      18,
      (u, v) => {
        const a = (v * Math.PI) / 2;
        return contour(
          u,
          Math.cos(a) ** 0.47,
          side * (0.028 + (depth - 0.028) * Math.sin(a) ** 0.58),
        );
      },
      side === 1 ? 0 : 1,
      true,
      side === -1,
    );
  }
  function band(z: number, r: number, thickness: number, mat: number) {
    surface(
      88,
      8,
      (u, v) =>
        contour(
          u,
          r + thickness * Math.cos(tau * v),
          z + thickness * Math.sin(tau * v),
        ),
      mat,
    );
  }
  band(0, 0.958, 0.058, 4);
  band(0, 1.013, 0.012, 3);
  for (const side of [-1, 1]) band(side * 0.056, 1, 0.021, 2);
  function oval(
    x: number,
    y: number,
    z: number,
    a: number,
    b: number,
    c: number,
    mat: number,
  ) {
    surface(
      24,
      12,
      (u, v) => [
        x + a * Math.cos(tau * u) * Math.sin(Math.PI * v),
        y + b * Math.sin(tau * u) * Math.sin(Math.PI * v),
        z - c * Math.cos(Math.PI * v),
      ],
      mat,
    );
  }
  if (explorer) {
    // Reinforced hinge on the long edge opposite the zip.
    oval(-w, 0, 0, 0.038, 0.76, 0.094, 1);
  } else if (bag) {
    // Flat curved strap with raised edges.
    for (const offset of [0, -0.093, 0.093]) {
      surface(
        14,
        60,
        (u, v) => {
          const t = Math.PI * v,
            r = offset ? 0.009 : 0.032;
          return [
            (1.098 + r * Math.cos(tau * u)) * Math.cos(t),
            -0.14 + (1.46 + r * Math.cos(tau * u)) * Math.sin(t),
            offset +
              (offset ? 0.009 : 0.115) * signPow(Math.sin(tau * u), 0.38),
          ];
        },
        offset ? 1 : 2,
      );
    }
    for (const s of [-1, 1]) {
      oval(s * 1.085, -0.14, 0, 0.058, 0.162, 0.13, 2);
      oval(s * 1.135, -0.14, 0, 0.027, 0.118, 0.105, 1);
    }
  } else {
    surface(
      12,
      38,
      (u, v) => [
        (0.34 + 0.04 * Math.cos(tau * u)) * Math.cos(Math.PI * v),
        0.9 + (0.34 + 0.04 * Math.cos(tau * u)) * Math.sin(Math.PI * v),
        0.072 * Math.sin(tau * u),
      ],
      2,
    );
    for (const s of [-1, 1]) {
      oval(0.57 * s, -1.07, -0.24, 0.104, 0.117, 0.094, 4);
      oval(0.57 * s, -1.07, -0.245, 0.11, 0.075, 0.07, 2);
    }
    oval(0, -1.086, 0.24, 0.335, 0.106, 0.094, 2);
    // Rear reinforcement ribs.
    for (const x of [-0.38, 0, 0.38])
      oval(x, -0.12, -0.422, 0.048, 0.6, 0.039, 1);
  }
  for (const s of [-1, 1]) {
    oval(
      0.067 * s,
      center + h + (explorer ? 0.036 : 0.047),
      0,
      0.081,
      0.036,
      0.045,
      3,
    );
    oval(
      (explorer ? 0.18 : 0.23) * s,
      center + h + (explorer ? 0.038 : 0.055),
      0,
      explorer ? 0.095 : 0.13,
      0.023,
      0.047,
      2,
    );
  }
  return { vertices, normals, faces, uv };
}
