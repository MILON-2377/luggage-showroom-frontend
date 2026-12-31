import WhyPartnerWithUs from "@/src/feature/public/home/components/WhyPartnerWithUs";
import CustomizationSection from "@/src/feature/public/home/components/CustomizationSection";
import FinalCtaSection from "@/src/feature/public/home/components/FinalCtaSection";
import HeroBanner from "@/src/feature/public/home/components/HeroBanner";
import ManufacturingCapabilities from "@/src/feature/public/home/components/ManufacturingCapabilities";
import ProductEngineering from "@/src/feature/public/home/components/ProductEngineering.tsx";
import QualityAssuranceTesting from "@/src/feature/public/home/components/QualityAssuranceTesting";
import TrustStrip from "@/src/feature/public/home/components/TrustStrip";
import { FeaturedProductsSection } from "@/src/feature/public/home/components";
import ClientReviews from "@/src/feature/public/home/components/client-reviews/ClientRevies";
import HomeSectionGuide from "@/src/feature/public/home/components/HomeSectionGuide";

export default function HomePage() {
  return (
    <main className="w-full bg-background">
      <div id="hero">
        <HeroBanner />
      </div>
      <FeaturedProductsSection />
      <div id="trust">
        <TrustStrip />
      </div>
      <div id="customization">
        <CustomizationSection />
      </div>
      <div id="engineering">
        <ProductEngineering />
      </div>
      <div id="manufacturing">
        <ManufacturingCapabilities />
      </div>
      <QualityAssuranceTesting />
      <ClientReviews />
      <WhyPartnerWithUs />
      <FinalCtaSection />
      <HomeSectionGuide />
    </main>
  );
}
