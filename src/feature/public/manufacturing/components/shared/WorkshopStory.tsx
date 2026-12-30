import {
  Check,
  Factory,
  House,
  MapPin,
  Pencil,
  Scissors,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { ContentCopy } from "../../types/manufacturing.types";
import { ManufacturingBlock, ManufacturingHeading } from "./ManufacturingUi";
import ManufacturingSurface from "./ManufacturingSurface";
import "./atelier.css";

function Community() {
  return (
    <div className="at-village">
      <div className="at-sun" />
      <div className="at-hill" />
      <div className="at-hill at-hill-near" />
      <div className="at-house">
        <House />
      </div>
      <div className="at-works">
        <Factory />
      </div>
      <MapPin className="at-pin" fill="#851e35" color="#ffdf9b" />
      <svg className="at-path" viewBox="0 0 300 60">
        <path
          d="M45 8C23 63 286 45 255 8"
          stroke="#a87538"
          strokeWidth="4"
          strokeDasharray="7 6"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}
function Brief() {
  return (
    <div className="at-board">
      <div>
        {[0, 1, 2].map((i) => (
          <span key={i}>
            <Check />
          </span>
        ))}
      </div>
      <Pencil className="at-pencil" fill="#dfa856" />
    </div>
  );
}
function Schedule() {
  return (
    <div className="at-line">
      <div className="at-clock">
        <i />
      </div>
      <div className="at-belt">
        {[0, 1, 2].map((i) => (
          <div className="at-box" key={i}>
            <span />
          </div>
        ))}
      </div>
    </div>
  );
}
function Material() {
  return (
    <div className="at-deck">
      {["#435944", "#c39456", "#db9e93", "#711a2b"].map((color, i) => (
        <div
          key={color}
          style={{ backgroundColor: color, rotate: i * 26 - 39 + "deg" }}
        >
          <i />
        </div>
      ))}
    </div>
  );
}
function Cutting() {
  return (
    <div className="at-press">
      <div className="at-bed">
        <div className="at-leather">
          <i />
        </div>
      </div>
      <div className="at-rail">
        <div className="at-head">
          <Scissors />
          <i />
        </div>
      </div>
    </div>
  );
}
function Branding() {
  return (
    <div className="at-tag">
      <div>CC</div>
      <Sparkles />
    </div>
  );
}
function Quality() {
  return (
    <div className="at-case">
      <ShieldCheck />
      <div className="at-lens" />
    </div>
  );
}
const illustrations = {
  community: Community,
  brief: Brief,
  schedule: Schedule,
  material: Material,
  cutting: Cutting,
  branding: Branding,
  quality: Quality,
};

export default function WorkshopStory({
  scene,
  content,
  id,
}: {
  scene: keyof typeof illustrations;
  content: ContentCopy;
  id?: string;
}) {
  const Illustration = illustrations[scene];
  return (
    <ManufacturingBlock id={id}>
      <div className={"atelier atelier-" + scene}>
        <ManufacturingHeading {...content} />
        <div aria-hidden="true" className="at-display">
          <div className="at-world">
            <Illustration />
          </div>
        </div>
        <ol>
          {content.items.map(({ title, description }, index) => (
            <li key={title}>
              <ManufacturingSurface className="at-detail">
                <span aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </ManufacturingSurface>
            </li>
          ))}
        </ol>
      </div>
    </ManufacturingBlock>
  );
}
