"use client";

import { useState } from "react";
import InquiryBasketTrigger from "./InquiryBasketTrigger";
import InquiryBasketDrawer from "./InquiryBasketDrawer";

// Local drawer visibility only. Item state continues to use the existing provider.
export default function InquiryBasketControl() {
  const [open, setOpen] = useState(false);
  return <>
    <InquiryBasketTrigger onClick={() => setOpen(true)} className="h-11 border-[#bc986a] bg-[#fffcf6]/70 text-[#6e1d29] hover:bg-[#fffaf0]" />
    <InquiryBasketDrawer open={open} onClose={() => setOpen(false)} />
  </>;
}
