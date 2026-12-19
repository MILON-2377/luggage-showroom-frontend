import { PublicHeader } from "@/src/feature/layout/components/public/PublicHeader";
import { InquiryBasketProvider } from "@/src/feature/public/inquiry";



export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <InquiryBasketProvider>
      <main>
   
        <PublicHeader />
        {children}
      </main>
    </InquiryBasketProvider>
  );
}