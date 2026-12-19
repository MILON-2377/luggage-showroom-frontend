"use client";

import { useState } from "react";

import { useLanguage } from "@/src/providers";
import type {
  ManufacturingCopy,
  ManufacturingData,
} from "../types/manufacturing.types";
import CustomManufacturing from "./capabilities/CustomManufacturing";
import EquipmentAndWorkstations from "./capabilities/EquipmentAndWorkstations";
import FactoryVisitSection from "./capabilities/FactoryVisitSection";
import ProductionCapacity from "./capabilities/ProductionCapacity";
import ProductionPlanning from "./capabilities/ProductionPlanning";
import ResponsibleManufacturing from "./capabilities/ResponsibleManufacturing";
import ManufacturingFaq from "./conversion/ManufacturingFaq";
import ManufacturingInquiryCta from "./conversion/ManufacturingInquiryCta";
import ManufacturingHero from "./hero/ManufacturingHero";
import FactoryGallery from "./overview/FactoryGallery";
import ManufacturingOverview from "./overview/ManufacturingOverview";
import ManufacturingStatistics from "./overview/ManufacturingStatistics";
import BrandingAndFinishing from "./process/BrandingAndFinishing";
import CuttingAndForming from "./process/CuttingAndForming";
import ManufacturingProcess from "./process/ManufacturingProcess";
import MaterialPreparation from "./process/MaterialPreparation";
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
    <main className="w-full overflow-x-clip bg-background text-foreground">
      <ManufacturingHero copy={copy} data={data} />
      <ManufacturingOverview copy={copy} />
      <ManufacturingStatistics copy={copy} data={data} />
      <ProductionCategories
        copy={copy}
        selected={selected}
        onSelect={setSelected}
        allowLocalPreview={Boolean(data.allowLocalPreview)}
      />
      <ManufacturingProcess copy={copy} />
      <MaterialPreparation copy={copy} />
      <CuttingAndForming copy={copy} />
      <SewingAndAssembly copy={copy} />
      <BrandingAndFinishing copy={copy} />
      <QualityControl copy={copy} />
      <PackagingAndDispatch copy={copy} />
      <ProductionCapacity copy={copy} />
      <EquipmentAndWorkstations copy={copy} />
      <FactoryGallery copy={copy} images={data.gallery} />
      <CustomManufacturing copy={copy} href={data.oemOdmHref} />
      <ResponsibleManufacturing copy={copy} />
      <ProductionPlanning copy={copy} />
      <FactoryVisitSection copy={copy} href={data.contactHref} />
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