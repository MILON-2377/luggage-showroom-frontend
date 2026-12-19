import { Button } from "@/src/components/ui/button";
import WhyPartnerWithUs from "@/src/feature/public/home/components/WhyPartnerWithUs";
import CustomizationSection from "@/src/feature/public/home/components/CustomizationSection";
import FinalCtaSection from "@/src/feature/public/home/components/FinalCtaSection";
import HeroBanner from "@/src/feature/public/home/components/HeroBanner";
import ManufacturingCapabilities from "@/src/feature/public/home/components/ManufacturingCapabilities";
import ProductEngineering from "@/src/feature/public/home/components/ProductEngineering.tsx";
import QualityAssuranceTesting from "@/src/feature/public/home/components/QualityAssuranceTesting";
import ClientReviews from "@/src/feature/public/home/components/Reviews";
import TrustStrip from "@/src/feature/public/home/components/TrustStrip";
import { Suspense } from "react";
import ContactUsSection from "@/src/feature/public/contact-us/components/ContactUsSection";
import { LanguageSwitcher } from "@/src/feature/layout";
import { FeaturedProductsSection } from "@/src/feature/public/home/components";

export default function HomePage() {
  return (
    <main className="w-full bg-background">
      <HeroBanner />

      <LanguageSwitcher />

      <Button variant="accent">
        Test Shadcn Button
      </Button>

      <FeaturedProductsSection />
      <TrustStrip />
      <CustomizationSection />
      <ProductEngineering />
      <ManufacturingCapabilities />
      <QualityAssuranceTesting />
      <ClientReviews />
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <ContactUsSection home />
      </Suspense>
      <WhyPartnerWithUs />
      <FinalCtaSection />
    </main>
  );
}