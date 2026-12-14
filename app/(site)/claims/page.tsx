import type { Metadata } from "next";
import { ClaimsLanding } from "@/components/sections/claims-page";
import { claimInfo, claimsPage } from "@/content/claims";

export const metadata: Metadata = {
  title: `${claimInfo.title} | Provident Insurance`,
  description: claimsPage.metaDescription,
};

/** Making a claim, car insurance first: the modal's first screen as a page. */
export default function ClaimsPage() {
  return <ClaimsLanding active="car" />;
}
