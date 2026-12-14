import type { Metadata } from "next";
import { OnlineChecklist } from "@/components/sections/claim-parts";
import { ClaimStep } from "@/components/sections/claims-page";
import { claimInfo, claimsPage } from "@/content/claims";

export const metadata: Metadata = {
  title: `${claimInfo.formLabel} | Provident Insurance`,
  description: claimsPage.metaDescription,
};

/** The modal's "Have these ready" step, before the online claim form. */
export default function LodgeOnlinePage() {
  return (
    <ClaimStep title={claimInfo.checklistTitle} intro={claimInfo.checklistIntro}>
      <OnlineChecklist />
    </ClaimStep>
  );
}
