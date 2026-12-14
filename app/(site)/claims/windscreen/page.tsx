import type { Metadata } from "next";
import { GlassDetails } from "@/components/sections/claim-parts";
import { ClaimStep } from "@/components/sections/claims-page";
import { claimInfo, claimsPage } from "@/content/claims";

export const metadata: Metadata = {
  title: `${claimInfo.glass.buttonLabel} claims | Provident Insurance`,
  description: claimsPage.metaDescription,
};

/** The modal's windscreen or glass step. */
export default function WindscreenPage() {
  return (
    <ClaimStep title={claimInfo.glass.title} intro={claimInfo.glass.intro}>
      <GlassDetails />
    </ClaimStep>
  );
}
