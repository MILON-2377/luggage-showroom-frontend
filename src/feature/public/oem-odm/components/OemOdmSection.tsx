"use client";

import { useState } from "react";
import { useLanguage } from "@/src/providers";
import type { OemOdmData, OemOdmCopy, Selection } from "../types/oem-odm.types";
import "./studio.css";
import StudioJourney from "./StudioJourney";
import OemOdmHero from "./OemOdmHero";
import OemOdmComparison from "./OemOdmComparison";
import OemServiceSection from "./OemServiceSection";
import MaterialAndFinishSelector from "./MaterialAndFinishSelector";
import OemOdmInquiryCta from "./OemOdmInquiryCta";

export default function OemOdmSection({
  data,
  copy: providedCopy,
}: {
  data: OemOdmData;
  copy?: OemOdmCopy;
}) {
  const { t } = useLanguage();
  const copy = providedCopy ?? t.oemOdm;
  const [selection, setSelection] = useState<Selection>({
    color: data.colors[0]?.id ?? "sand",
    material: data.materials[0] ?? "eva",
    approach: "OEM",
  });

  const onApproach = (approach: Selection["approach"]) =>
    setSelection((value) => ({ ...value, approach }));

  return (
    <main className="oem-studio w-full overflow-x-clip bg-background text-foreground">
      <OemOdmHero copy={copy} />
      <OemOdmComparison
        copy={copy}
        selected={selection.approach}
        onSelect={onApproach}
      />
      <OemServiceSection copy={copy} />
      <StudioJourney
        copy={copy}
        kind="process"
        pause={t.homeJourney.pause}
        play={t.homeJourney.resume}
      />
      <MaterialAndFinishSelector
        pause={t.homeJourney.pause + " · " + copy.materials.color}
        play={t.homeJourney.resume + " · " + copy.materials.color}
        copy={copy}
        data={data}
        selection={selection}
        onColor={(color) => setSelection((value) => ({ ...value, color }))}
        onMaterial={(material) =>
          setSelection((value) => ({ ...value, material }))
        }
      />
      <StudioJourney
        copy={copy}
        kind="branding"
        pause={t.homeJourney.pause}
        play={t.homeJourney.resume}
      />
      <StudioJourney
        copy={copy}
        kind="sample"
        pause={t.homeJourney.pause}
        play={t.homeJourney.resume}
      />
      <StudioJourney
        copy={copy}
        kind="quality"
        pause={t.homeJourney.pause}
        play={t.homeJourney.resume}
      />
      <OemOdmInquiryCta
        copy={copy}
        data={data}
        selection={selection}
        onApproach={onApproach}
      />
    </main>
  );
}
