import { makeCase } from "./caseMesh";

// Orthographic depth-buffer renderer, including browsers with GPU acceleration disabled.
export function studio(root: HTMLDivElement | null) {
  if (!root) return;
  const canvas = root.querySelector("canvas")!;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const button = root.querySelector<HTMLButtonElement>(
    "button[data-rotation]",
  )!;
  const explorer = root.dataset.model === "explorer";
  const bag = root.dataset.model === "rose";
  const image = new Image();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let playing = !reduced.matches,
    visible = false,
    frame = 0,
    last = 0,
    dirty = true,
    disposed = false;
  let yaw = -0.25,
    pitch = 0.07,
    drag: number | null = null,
    x = 0,
    y = 0;
  const side = canvas.width;
  const output = ctx.createImageData(side, side),
    pixels = output.data;
  const depth = new Float32Array(side * side);
  let model: ReturnType<typeof makeCase> | undefined,
    projected: Float32Array,
    texture: Uint8ClampedArray;
  function draw() {
    if (!model) return;
    const { vertices, normals, faces, uv } = model;
    const cos = Math.cos(yaw),
      sin = Math.sin(yaw),
      cp = Math.cos(pitch),
      sp = Math.sin(pitch);
    const scale = side * (bag ? 0.345 : 0.363);
    const tint = root!.dataset.preview || root!.dataset.color || "original",
      finish = root!.dataset.finish;
    const custom = bag && tint !== "original";
    const hex = parseInt(tint.slice(1), 16);
    const body = explorer
      ? [12, 137, 210]
      : custom
        ? [hex >> 16, (hex >> 8) & 255, hex & 255]
        : bag
          ? [255, 182, 216]
          : [39, 193, 208];
    const trim = explorer
      ? [hex >> 16, (hex >> 8) & 255, hex & 255]
      : custom
        ? body.map((n) => n * 0.69)
        : bag
          ? [219, 57, 118]
          : [205, 12, 86];
    const palette = [
      body,
      body,
      trim,
      [234, 196, 132],
      trim.map((n) => n * 0.43),
    ];
    depth.fill(-Infinity);
    pixels.fill(0);
    for (let i = 0; i < vertices.length; i++) {
      const [x, y, z] = vertices[i],
        [nx, ny, nz] = normals[i],
        k = i * 4;
      const dz = z * cos - x * sin;
      projected[k] = side / 2 + (x * cos + z * sin) * scale;
      projected[k + 1] = side / 2 - (y * cp - dz * sp) * scale;
      projected[k + 2] = y * sp + dz * cp;
      const X = nx * cos + nz * sin,
        Z = nz * cos - nx * sin,
        Y = ny * cp - Z * sp;
      const front = ny * sp + Z * cp;
      const l = Math.max(0, -0.42 * X + 0.56 * Y + 0.71 * front);
      const shine = Math.max(0, -0.23 * X + 0.32 * Y + 0.92 * front);
      projected[k + 3] =
        0.61 +
        0.1 * Math.max(0, Y) +
        0.47 * l +
        (finish === "pu" ? 0.44 : finish === "polyester" ? 0.035 : 0.14) *
          shine ** 26;
    }
    const v = projected;
    for (const [i, j, k, mat] of faces) {
      const a = 4 * i,
        b = 4 * j,
        c = 4 * k;
      const ax = v[a],
        ay = v[a + 1],
        bx = v[b] - ax,
        by = v[b + 1] - ay,
        cx = v[c] - ax,
        cy = v[c + 1] - ay;
      const det = bx * cy - by * cx;
      if (Math.abs(det) < 0.00001) continue;
      const x0 = Math.max(0, Math.ceil(Math.min(ax, v[b], v[c]))),
        x1 = Math.min(side - 1, Math.max(ax, v[b], v[c]));
      const y0 = Math.max(0, Math.ceil(Math.min(ay, v[b + 1], v[c + 1]))),
        y1 = Math.min(side - 1, Math.max(ay, v[b + 1], v[c + 1]));
      const color = palette[mat];
      for (let py = y0; py <= y1; py++)
        for (let px = x0; px <= x1; px++) {
          const t = ((px - ax) * cy - (py - ay) * cx) / det,
            u = ((py - ay) * bx - (px - ax) * by) / det,
            w = 1 - t - u;
          if (t < -0.00001 || u < -0.00001 || w < -0.00001) continue;
          const z = w * v[a + 2] + t * v[b + 2] + u * v[c + 2],
            p = py * side + px;
          if (z <= depth[p]) continue;
          depth[p] = z;
          let light = w * v[a + 3] + t * v[b + 3] + u * v[c + 3];
          if (finish === "polyester" && mat < 2)
            light *= (px + py) % 3 === 0 ? 0.92 : 1.02;
          let r = color[0],
            g = color[1],
            blue = color[2];
          if (mat === 0) {
            const tx = Math.round(
              w * (uv[i] % 768) + t * (uv[j] % 768) + u * (uv[k] % 768),
            );
            const ty = Math.round(
              w * Math.floor(uv[i] / 768) +
                t * Math.floor(uv[j] / 768) +
                u * Math.floor(uv[k] / 768),
            );
            const q = 4 * (ty * 768 + tx);
            // Blend the print into the trim at the rounded edge in model space.
            const localZ =
              w * vertices[i][2] + t * vertices[j][2] + u * vertices[k][2];
            const edge = Math.max(
              0,
              Math.min(
                1,
                (localZ - (explorer ? 0.046 : bag ? 0.13 : 0.23)) /
                  (explorer ? 0.048 : 0.14),
              ),
            );
            const mix = edge * edge * (3 - 2 * edge);
            if (custom) light *= 1 + (texture[q] / 251 - 1) * mix;
            else {
              r += (texture[q] - r) * mix;
              g += (texture[q + 1] - g) * mix;
              blue += (texture[q + 2] - blue) * mix;
            }
          }
          pixels[p * 4] = r * light;
          pixels[p * 4 + 1] = g * light;
          pixels[p * 4 + 2] = blue * light;
          pixels[p * 4 + 3] = 255;
        }
    }
    ctx!.putImageData(output, 0, 0);
    canvas.style.opacity = "1";
  }
  function schedule() {
    if (visible && model && !frame && !disposed)
      frame = requestAnimationFrame(tick);
  }
  function tick(now: number) {
    frame = 0;
    if (!visible || disposed) return;
    if (playing && drag === null && last && (dirty || now - last >= 33))
      yaw += Math.min(now - last, 100) * 0.00035;
    if (dirty || now - last >= 33) {
      draw();
      last = now;
      dirty = false;
    }
    if (playing && drag === null) schedule();
  }
  function paint() {
    dirty = true;
    schedule();
  }
  function status() {
    button.setAttribute(
      "aria-label",
      playing ? button.dataset.pause! : button.dataset.play!,
    );
    button.setAttribute("aria-pressed", String(!playing));
    last = 0;
    paint();
  }
  function motion() {
    playing = !reduced.matches;
    status();
  }
  button.onclick = () => {
    playing = !playing;
    status();
  };
  canvas.onpointerdown = (e) => {
    drag = e.pointerId;
    x = e.clientX;
    y = e.clientY;
    canvas.setPointerCapture(drag);
  };
  canvas.onpointermove = (e) => {
    if (drag !== e.pointerId) return;
    yaw += (e.clientX - x) * 0.016;
    pitch += (e.clientY - y) * 0.013;
    x = e.clientX;
    y = e.clientY;
    paint();
  };
  canvas.onlostpointercapture = () => {
    drag = null;
    last = 0;
    paint();
  };
  canvas.onkeydown = (e) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key))
      return;
    e.preventDefault();
    yaw += e.key === "ArrowLeft" ? -0.25 : e.key === "ArrowRight" ? 0.25 : 0;
    pitch += e.key === "ArrowUp" ? -0.25 : e.key === "ArrowDown" ? 0.25 : 0;
    paint();
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    last = 0;
    paint();
  });
  observer.observe(canvas);
  const changes = new MutationObserver(status);
  changes.observe(root, {
    attributes: true,
    subtree: true,
    attributeFilter: [
      "data-preview",
      "data-color",
      "data-finish",
      "data-play",
      "data-pause",
    ],
  });
  reduced.addEventListener("change", motion);
  status();
  image.onload = () => {
    if (disposed) return;
    const buffer = document.createElement("canvas");
    buffer.width = buffer.height = 768;
    const context = buffer.getContext("2d")!;
    context.drawImage(image, 0, 0, 768, 768);
    texture = context.getImageData(0, 0, 768, 768).data;
    model = makeCase(bag, explorer);
    projected = new Float32Array(model.vertices.length * 4);
    paint();
  };
  image.src = explorer
    ? "/explorer.webp"
    : "/oem-studio/" + root.dataset.model + ".webp";
  return () => {
    disposed = true;
    image.onload = null;
    cancelAnimationFrame(frame);
    observer.disconnect();
    changes.disconnect();
    reduced.removeEventListener("change", motion);
    button.onclick = null;
    canvas.onpointerdown =
      canvas.onpointermove =
      canvas.onlostpointercapture =
      canvas.onkeydown =
        null;
  };
}
