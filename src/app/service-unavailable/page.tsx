import type { Metadata } from "next";

import { ServiceUnavailableView } from "./service-unavailable-view";

export const metadata: Metadata = {
  title: "Service temporarily unavailable",
  robots: { index: false, follow: false },
};

export default function ServiceUnavailablePage() {
  return <ServiceUnavailableView />;
}