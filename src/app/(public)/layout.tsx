import { PublicHeader } from "@/src/feature/layout/components/public/PublicHeader";
import { InquiryBasketProvider } from "@/src/feature/public/inquiry";
import {Button} from "@/src/components/ui/button";


export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <InquiryBasketProvider>
      <main>
        <Button/>
        <PublicHeader />
        {children}
      </main>
    </InquiryBasketProvider>
  );
}