import { notFound, permanentRedirect } from "next/navigation";
import { CLAIM_REDIRECTS, claimHref } from "@/content/claims";

/**
 * /claims/windscreen, /claims/mechanical-breakdown and the like: short addresses for each part of
 * the claims page, handy to read out on a call. Each goes to its section on /claims.
 */
export default async function ClaimStepRedirect({ params }: { params: Promise<{ type: string }> }) {
  const { type: slug } = await params;
  const section = CLAIM_REDIRECTS[slug];
  if (!section) notFound();
  permanentRedirect(claimHref(section));
}
