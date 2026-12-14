import type { Metadata } from "next";
import { ClaimsLanding } from "@/components/sections/claims-page";
import { claimInfo, claimsPage } from "@/content/claims";

export const metadata: Metadata = {
  title: `${claimInfo.glass.title} | Provident Insurance`,
  description: claimsPage.metaDescription,
};

/** /claims with the windscreen or glass claim dialog open, so it can be linked to. */
export default function WindscreenPage() {
  return <ClaimsLanding active="car" glassOpen />;
}
