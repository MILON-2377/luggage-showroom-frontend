"use client";

import { useState } from "react";

import {
  InquiryBasketDrawer,
  InquiryBasketTrigger,
} from "@/src/feature/public/inquiry";

interface PublicInquiryNavActionProps {
  className?: string;
}

export function PublicInquiryNavAction({
  className,
}: PublicInquiryNavActionProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <>
      <InquiryBasketTrigger
        onClick={() => setIsDrawerOpen(true)}
        className={className}
      />
      <InquiryBasketDrawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </>
  );
}