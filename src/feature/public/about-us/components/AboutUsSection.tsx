import type en from "@/src/providers/dictionaries/en";
import "./about.css";
import { AboutGuide, ProductStudy } from "./AboutDisplays";
import AboutIntroduction, {
  type AboutIntroductionProps,
} from "./AboutIntroduction";

import CompanyStory, { type CompanyStoryProps } from "./CompanyStory";

import CompanyVerification, {
  type CompanyVerificationProps,
} from "./CompanyVerification";

import CompanyStatistics, {
  type CompanyStatisticsProps,
} from "./CompanyStatistics";

import CompanyMilestones, {
  type CompanyMilestonesProps,
} from "./CompanyMilestones";

import MarketsAndCustomers, {
  type MarketsAndCustomersProps,
} from "./MarketsAndCustomers";

import OurTeam, { type OurTeamProps } from "./OurTeam";

import FactoryOfficeGallery, {
  type FactoryOfficeGalleryProps,
} from "./FactoryOfficeGallery";

export interface AboutUsSectionProps {
  copy: typeof en.aboutUs;
  rotation: typeof en.oemOdm.hero;
  introduction: AboutIntroductionProps;
  story: CompanyStoryProps;
  verification: CompanyVerificationProps;
  statistics?: CompanyStatisticsProps;
  milestones: CompanyMilestonesProps;
  markets: MarketsAndCustomersProps;
  team?: OurTeamProps;
  gallery: FactoryOfficeGalleryProps;
}

export default function AboutUsSection({
  copy,
  rotation,
  introduction,
  story,
  verification,
  statistics,
  milestones,
  markets,
  team,
  gallery,
}: AboutUsSectionProps) {
  return (
    <div className="ap-page">
      <AboutGuide label={copy.profile.sections} />
      <AboutIntroduction {...introduction} />
      {statistics && <CompanyStatistics {...statistics} />}
      <CompanyStory {...story} />
      <CompanyMilestones {...milestones} />
      {team && <OurTeam {...team} />}
      <ProductStudy
        copy={copy}
        rotation={rotation}
        products={introduction.productFamilies}
      />
      <FactoryOfficeGallery {...gallery} />
      <MarketsAndCustomers {...markets} />
      <CompanyVerification {...verification} />
    </div>
  );
}
