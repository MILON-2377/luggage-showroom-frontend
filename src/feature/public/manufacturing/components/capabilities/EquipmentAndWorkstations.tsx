import Image from "next/image";
import {
  ManufacturingBlock,
  ManufacturingHeading,
} from "../shared/ManufacturingUi";
import type { CopyProps } from "../../types/manufacturing.types";

const photos = ["materials", "stitching", "finishing"];
export default function EquipmentAndWorkstations({ copy }: CopyProps) {
  return (
    <ManufacturingBlock id="workspaces">
      <ManufacturingHeading {...copy.equipment} />
      <div
        role="radiogroup"
        className="mf-album"
        aria-label={copy.equipment.title}
      >
        {copy.equipment.items.map((item, index) => (
          <div className="mf-slide" key={item.title}>
            <input
              type="radio"
              name="mf-station"
              className="sr-only"
              id={"mf-station-" + index}
              defaultChecked={index === 0}
            />
            <label htmlFor={"mf-station-" + index}>
              <span>0{index + 1}</span>
              {item.title}
            </label>
            <figure>
              <Image
                fill
                src={"/manufacturing-atelier/story/" + photos[index] + ".webp"}
                sizes="(max-width:850px) 90vw, 55vw"
                alt={item.title}
              />
              <figcaption>{item.description}</figcaption>
            </figure>
          </div>
        ))}
      </div>
    </ManufacturingBlock>
  );
}
