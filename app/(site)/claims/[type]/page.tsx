import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClaimsLanding } from "@/components/sections/claims-page";
import { CLAIM_TYPE_SLUGS, claimInfo, claimsPage } from "@/content/claims";

/** Only the three tile pages exist; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(CLAIM_TYPE_SLUGS).map((type) => ({ type }));
}

export async function generateMetadata({ params }: PageProps<"/claims/[type]">): Promise<Metadata> {
  const { type } = await params;
  const claimType = CLAIM_TYPE_SLUGS[type];
  return {
    title: claimType ? `${claimInfo.tabs[claimType].label} claims | Provident Insurance` : "Provident Insurance",
    description: claimsPage.metaDescription,
  };
}

/** /claims/mechanical-breakdown, /claims/credit-insurance and /claims/gap: the landing page with that tile chosen. */
export default async function ClaimTypePage({ params }: PageProps<"/claims/[type]">) {
  const { type } = await params;
  const claimType = CLAIM_TYPE_SLUGS[type];
  if (!claimType) notFound();
  return <ClaimsLanding active={claimType} />;
}
