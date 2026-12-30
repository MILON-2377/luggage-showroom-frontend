import {
  Flag,
  PackageCheck,
  Pause,
  Play,
  Tags,
  Boxes,
  ClipboardCheck,
} from "lucide-react";
import {
  ManufacturingBlock,
  ManufacturingHeading,
} from "../shared/ManufacturingUi";
import type { CopyProps } from "../../types/manufacturing.types";

const icons = [Tags, Boxes, ClipboardCheck];

function FreightTruck() {
  return (
    <svg className="work-truck" viewBox="0 0 160 76" fill="none">
      <defs>
        <linearGradient id="work-red" x2="0" y2="1">
          <stop stopColor="#f49873" />
          <stop offset=".1" stopColor="#bb3d43" />
          <stop offset="1" stopColor="#4c081d" />
        </linearGradient>
        <linearGradient id="work-glass" x2="1" y2="1">
          <stop stopColor="#fff0c0" />
          <stop offset="1" stopColor="#bd8550" />
        </linearGradient>
      </defs>
      <path d="M4 55H155V66H4Z" fill="#241423" />
      <path d="M63 60h44v7H63z" fill="#c6a876" />
      <g className="truck-body">
        <rect
          x="3"
          y="3"
          width="100"
          height="54"
          rx="5"
          fill="url(#work-red)"
          stroke="#ffda94"
          strokeWidth="2"
        />
        <path
          d="M109 56V23Q109 11 117 11H131L150 34V55Z"
          fill="url(#work-red)"
          stroke="#ffda94"
          strokeWidth="2"
        />
        <path d="M116 18H129L143 34H116Z" fill="url(#work-glass)" />
        <path
          d="M117 40H124M142 47H151M5 50H101M147 58H157"
          stroke="#ffdd92"
          strokeWidth="3"
        />
        <text
          x="52"
          y="39"
          fill="#ffdfa2"
          fontFamily="Georgia"
          fontSize="36"
          textAnchor="middle"
          letterSpacing="-4"
        >
          CC
        </text>
        <path
          d="M11 27h13m55 0h14M10 31h10m63 0h11"
          stroke="#ffce7e"
          strokeWidth="1.7"
        />
        <path d="M110 45h29l9-6" stroke="#f0bb71" strokeWidth="2" />
      </g>
      {[23, 49, 129].map((x) => (
        <g key={x} transform={"translate(" + x + " 64)"}>
          <circle r="12" fill="#150e19" />
          <circle r="8" stroke="#e0ae6f" strokeWidth="2" fill="#69424a" />
          <path
            className="work-spokes"
            d="M-7 0H7M0-7V7M-5-5L5 5M-5 5L5-5"
            stroke="#f8ddb5"
            strokeWidth="1.5"
          />
          <circle r="3" fill="#d2a16b" />
        </g>
      ))}
    </svg>
  );
}

export default function PackagingAndDispatch({ copy }: CopyProps) {
  const content = copy.stages.packaging;
  return (
    <ManufacturingBlock>
      <div className="work-shipment">
        <ManufacturingHeading {...content} />
        <label className="work-toggle">
          <input type="checkbox" aria-label={copy.hero.pause} />
          <Pause size={17} />
          <Play size={17} />
        </label>
        <div className="work-road" aria-hidden="true">
          <svg
            viewBox="0 0 1200 210"
            className="work-land"
            preserveAspectRatio="none"
          >
            <path
              fill="#b15c52"
              d="M0 140L165 83 290 119 422 55 610 137 734 77 843 125 965 60 1200 160V210H0Z"
            />
            <path
              fill="#813744"
              d="M0 149L140 114 222 166 388 105 464 141 615 80 803 154 940 110 1100 150 1200 99V210H0Z"
            />
            <path
              fill="#502035"
              d="M0 140Q160 204 410 144T750 157T1200 102V210H0Z"
            />
            <path
              fill="#341522"
              stroke="#e6a763"
              strokeWidth="1.5"
              d="M0 209V115H38V68H52V125H70V92H85V144L130 118V144L177 118V209ZM965 209V139H991V87H1025V157H1043V110H1068V80H1077V59H1108V125H1141V100H1167V141H1200V209Z"
            />
            <path
              d="M0 204Q145 172 287 192T677 180T1200 180V210H0Z"
              fill="#291220"
            />
            <path
              d="M330 54h105M387 63h92M800 47h122M826 56h59"
              stroke="#ffc786"
              opacity=".6"
              strokeLinecap="round"
              strokeWidth="2"
            />
            <path
              d="M12 157H154M998 130H1021M1084 80H1103M1084 95H1103M1145 119H1163"
              stroke="#ffd499"
              strokeWidth="6"
              strokeDasharray="7 5"
            />
          </svg>
          <span>
            <PackageCheck />
          </span>
          <div>
            <FreightTruck />
          </div>
          <span>
            <Flag />
          </span>
        </div>
        <ol>
          {content.items.map(({ title, description }, i) => {
            const Icon = icons[i] ?? PackageCheck;
            return (
              <li key={title}>
                <Icon />
                <small>0{i + 1}</small>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </ManufacturingBlock>
  );
}
