"use client";

import "./factory.css";
import ManufacturingGuide from "./ManufacturingGuide";
import { useState } from "react";

import { useLanguage } from "@/src/providers";
import type {
  ManufacturingCopy,
  ManufacturingData,
} from "../types/manufacturing.types";
import CustomManufacturing from "./capabilities/CustomManufacturing";
import EquipmentAndWorkstations from "./capabilities/EquipmentAndWorkstations";
import ManufacturingFaq from "./conversion/ManufacturingFaq";
import ManufacturingInquiryCta from "./conversion/ManufacturingInquiryCta";
import ManufacturingHero from "./hero/ManufacturingHero";
import FactoryGallery from "./overview/FactoryGallery";
import ManufacturingOverview from "./overview/ManufacturingOverview";
import BrandingAndFinishing from "./process/BrandingAndFinishing";
import CuttingAndForming from "./process/CuttingAndForming";
import PackagingAndDispatch from "./process/PackagingAndDispatch";
import QualityControl from "./process/QualityControl";
import SewingAndAssembly from "./process/SewingAndAssembly";
import ProductionCategories from "./production-categories/ProductionCategories";

export default function ManufacturingSection({
  data,
  copy: providedCopy,
}: {
  data: ManufacturingData;
  copy?: ManufacturingCopy;
}) {
  const { t } = useLanguage();
  const copy = providedCopy ?? t.manufacturingPage;
  const [selected, setSelected] = useState("");

  return (
    <main className="mf-atelier w-full overflow-x-clip bg-background text-foreground">
      <ManufacturingGuide key={copy.overview.title} />
      <ManufacturingHero copy={copy} data={data} />
      <ManufacturingOverview copy={copy} />
      <ProductionCategories
        copy={copy}
        selected={selected}
        onSelect={setSelected}
        allowLocalPreview={Boolean(data.allowLocalPreview)}
      />
      <CuttingAndForming copy={copy} />
      <SewingAndAssembly copy={copy} />
      <BrandingAndFinishing copy={copy} />
      <QualityControl copy={copy} />
      <PackagingAndDispatch copy={copy} />
      <EquipmentAndWorkstations copy={copy} />
      <FactoryGallery copy={copy} images={data.gallery} />
      <CustomManufacturing copy={copy} href={data.oemOdmHref} />
      <ManufacturingFaq copy={copy} />
      <ManufacturingInquiryCta
        copy={copy}
        data={data}
        selected={selected}
        onSelect={setSelected}
      />
    </main>
  );
}
