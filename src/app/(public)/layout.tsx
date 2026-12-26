import { PublicHeader } from "@/src/feature/layout/components/public/PublicHeader";
import { InquiryBasketProvider } from "@/src/feature/public/inquiry";
import { VisitorTracker } from "@/src/feature/public/visitor/components/VisitorTracker";



export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <InquiryBasketProvider>
      <VisitorTracker />
      <main>
        <PublicHeader />
        {children}
      </main>
    </InquiryBasketProvider>
  );
}