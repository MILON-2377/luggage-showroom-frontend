import "./about-profile.css";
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
    <div className="about-profile bg-background">
      <AboutIntroduction {...introduction} />
      {statistics && <CompanyStatistics {...statistics} />}
      <CompanyStory {...story} />
      <CompanyMilestones {...milestones} />
      {team && <OurTeam {...team} />}
      <FactoryOfficeGallery {...gallery} />
      <MarketsAndCustomers {...markets} />
      <CompanyVerification {...verification} />
    </div>
  );
}
