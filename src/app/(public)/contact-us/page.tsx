import { Suspense } from "react";
import ContactUsSection from "@/src/feature/public/contact-us/components/ContactUsSection";

export default function ContactUsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <ContactUsSection />
    </Suspense>
  );
}