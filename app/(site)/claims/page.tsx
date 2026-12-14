import type { Metadata } from "next";
import { ClaimsPageContent } from "@/components/sections/claims-page";
import { claimInfo, claimsPage } from "@/content/claims";

export const metadata: Metadata = {
  title: `${claimInfo.title} | Provident Insurance`,
  description: claimsPage.metaDescription,
};

/** Making a claim: every kind of claim and the claims FAQs on one page. */
export default function ClaimsPage() {
  return <ClaimsPageContent />;
}
