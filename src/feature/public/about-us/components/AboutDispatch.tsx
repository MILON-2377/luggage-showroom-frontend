import {
  PackageCheck,
  Flag,
  Tags,
  Boxes,
  ClipboardCheck,
  Pause,
  Play,
} from "lucide-react";

const icons = [Tags, Boxes, ClipboardCheck];

function Landscape() {
  return (
    <svg
      className="ap-horizon"
      viewBox="0 0 1200 210"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="ap-sky" x2="0" y2="1">
          <stop stopColor="#421127" />
          <stop offset=".65" stopColor="#ab5150" />
          <stop offset="1" stopColor="#ffce85" />
        </linearGradient>
        <pattern
          id="ap-windows"
          width="14"
          height="13"
          patternUnits="userSpaceOnUse"
        >
          <path fill="#efb772" d="M2 2h6v4H2z" />
        </pattern>
      </defs>
      <path fill="url(#ap-sky)" d="M0 0h1200v210H0z" />
      <g fill="#ffe8af">
        {[42, 130, 262, 297, 400, 610, 675, 830, 923, 1077, 1172].map(
          (x, i) => (
            <circle
              key={x}
              cx={x}
              cy={18 + ((i * 23) % 59)}
              r={i % 3 === 0 ? 2 : 1}
            />
          ),
        )}
      </g>
      <path
        fill="#994449"
        d="M0 156L164 72 300 130 435 69 570 138 714 88 811 111 928 55 1200 160V210H0Z"
      />
      <path
        fill="#742d3e"
        d="M0 110L180 162 308 96 410 149 590 84 750 153 866 98 985 143 1200 62V210H0Z"
      />
      <path fill="#502035" d="M0 138Q180 206 410 144T750 157T1200 102V210H0Z" />
      <g fill="#331526" stroke="#df9c69" strokeWidth="1.5">
        <path d="M0 202V126H38V68H52V125H70V92H85V144L130 118V144L177 118V202Z" />
        <path d="M945 202V139H980V87H1015V157H1043V110H1068V80H1077V59H1108V125H1141V100H1167V141H1200V202Z" />
      </g>
      <path
        fill="url(#ap-windows)"
        d="M10 151H161V182H10ZM990 95H1009V158H990ZM1084 70H1103V159H1084ZM1146 108H1162V160H1146Z"
      />
      <path d="M0 191Q123 179 286 189T677 184T1200 177V210H0Z" fill="#281321" />
      <path
        d="M330 54h105M387 63h92M778 47h122M806 56h59"
        stroke="#ffc786"
        opacity=".5"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}
function DeliveryTruck() {
  return (
    <svg className="ap-truck" viewBox="0 0 112 62" fill="#721429">
      <defs>
        <linearGradient id="ap-paint" x2="0" y2="1">
          <stop stopColor="#f47968" />
          <stop offset=".15" stopColor="#ad3d50" />
          <stop offset="1" stopColor="#480918" />
        </linearGradient>
      </defs>
      <path d="M3 42h104v10H3z" fill="#43242b" />
      <rect
        x="3"
        y="2"
        width="68"
        height="44"
        rx="5"
        fill="url(#ap-paint)"
        stroke="#d9a960"
        strokeWidth="2"
      />
      <path
        d="M75 14Q75 10 79 10H91L106 31V47H75Z"
        fill="url(#ap-paint)"
        stroke="#f2ba76"
      />
      <path
        d="M80 18h10l11 14H80zM4 39h65v3H4zM100 38h7v5h-7z"
        fill="#ffe7b6"
      />
      <path d="M79 36h6M98 48h12" stroke="#cf9d5c" strokeWidth="3" />
      <text
        x="36"
        y="31"
        fill="#ffe6b0"
        fontFamily="Georgia"
        fontSize="24"
        textAnchor="middle"
      >
        CC
      </text>
      {[23, 87].map((x) => (
        <g key={x} transform={"translate(" + x + " 51)"}>
          <circle r="11" fill="#291c20" />
          <circle r="7" fill="#ecc58a" />
          <circle r="4" fill="#443237" />
          <path
            className="ap-spokes"
            d="M-6 0H6M0-6V6M-4-4L4 4M-4 4L4-4"
            stroke="#fff3cf"
            strokeWidth="1.5"
          />
          <circle r="2" fill="#a87445" />
        </g>
      ))}
    </svg>
  );
}
export default function AboutDispatch({
  copy,
}: {
  copy: {
    label: string;
    title: string;
    pause: string;
    steps: readonly (readonly string[])[];
  };
}) {
  return (
    <section className="ap-wrap ap-delivery">
      <small>{copy.label}</small>
      <h2>{copy.title}</h2>
      <label className="ap-toggle">
        <input type="checkbox" aria-label={copy.pause} />
        <Pause size={16} />
        <Play size={16} />
      </label>
      <div className="ap-route" aria-hidden="true">
        <Landscape />
        <span>
          <PackageCheck />
        </span>
        <div>
          <DeliveryTruck />
        </div>
        <span>
          <Flag />
        </span>
      </div>
      <ol className="ap-stats">
        {copy.steps.map(([title, description], i) => {
          const Icon = icons[i];
          return (
            <li key={title} className="ap-tile">
              <Icon />
              <small>0{i + 1}</small>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
