import { ArrowRight, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import {
  ClaimTypeDetails,
  INSURANCE_PANEL,
  INSURANCE_TABS,
  INSURANCE_TILE,
  INSURANCE_TILE_GRID,
  INSURANCE_TILE_ICON,
  INSURANCE_TILE_ICON_STROKE,
} from "@/components/sections/claim-parts";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { CLAIMS_FAQS_ID, CLAIMS_PATH, claimInfo, claimRoutes, claimsPage, type ClaimType } from "@/content/claims";
import { cn } from "@/lib/utils";

/**
 * The claims pages: the "Make a claim" modal laid out as pages, one address per screen, so a link
 * can take a customer straight to the step they need, and back and refresh keep their place.
 * Every word comes from content/claims.ts, the same source as the modal.
 */

/** Section titles on the claims page: Making a claim (or the step's own title), then Car Insurance Claims FAQs. */
const SECTION_TITLE = "text-2xl font-bold text-dark-grey md:text-3xl";

/**
 * The Claims page: its title, the Making a claim section (or a step of it), then the FAQs.
 * The FAQs are about car insurance, so only the car pages show them.
 */
function ClaimsShell({ faqs = true, children }: { faqs?: boolean; children: React.ReactNode }) {
  return (
    <Container className="py-10 md:py-16">
      <h1 className="text-3xl font-bold text-primary-dark md:text-5xl">{claimsPage.title}</h1>
      <section aria-labelledby="making-a-claim" className="mt-8 md:mt-12">
        {children}
      </section>
      {faqs && <ClaimsHelp />}
    </Container>
  );
}

/**
 * /claims and its tile pages: the modal's first screen. Each tile is a link, so every insurance
 * type has its own address; car insurance is /claims itself.
 */
export function ClaimsLanding({ active }: { active: ClaimType }) {
  return (
    <ClaimsShell faqs={active === "car"}>
        <h2 id="making-a-claim" className={SECTION_TITLE}>
          {claimInfo.title}
        </h2>
        <nav aria-label={claimsPage.chooseLabel} className="mt-4">
          <ul className={INSURANCE_TILE_GRID}>
            {INSURANCE_TABS.map(({ id, label, Icon }) => {
              const current = id === active;
              return (
                <li key={id} className="flex">
                  <Link
                    href={claimRoutes.types[id]}
                    scroll={false}
                    aria-current={current ? "page" : undefined}
                    data-state={current ? "active" : "inactive"}
                    className={cn(INSURANCE_TILE, "w-full no-underline")}
                  >
                    <Icon className={INSURANCE_TILE_ICON} strokeWidth={INSURANCE_TILE_ICON_STROKE} aria-hidden="true" />
                    <span>{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={INSURANCE_PANEL}>
          {active === "car" ? (
            <>
              <div className="space-y-2">
                {claimInfo.intro.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="primary" size="wide" className="w-full text-center sm:w-auto">
                  <Link href={claimRoutes.online}>{claimInfo.formLabel}</Link>
                </Button>
                <Button asChild variant="outline" size="wide" className="w-full text-center sm:w-auto">
                  <Link href={claimRoutes.glass}>{claimInfo.glass.buttonLabel}</Link>
                </Button>
              </div>
              <p className="mt-6">
                {claimInfo.callPrompt}{" "}
                <a href={claimInfo.phoneHref} className="font-bold text-primary underline underline-offset-4">
                  {claimInfo.callLabel}
                </a>
              </p>
            </>
          ) : (
            <ClaimTypeDetails type={active} />
          )}
        </div>
    </ClaimsShell>
  );
}

/** A step of the car claim (lodge online, or windscreen), with a Back link to /claims. */
export function ClaimStep({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <ClaimsShell>
        <Link href={CLAIMS_PATH} className="-ml-1 mb-2 inline-flex items-center gap-1 text-sm no-underline hover:underline">
          <ChevronLeft className="size-4" aria-hidden="true" />
          {claimsPage.backLabel}
        </Link>
        <h2 id="making-a-claim" className={SECTION_TITLE}>
          {title}
        </h2>
        <p className="mt-3">{intro}</p>
        {children}
    </ClaimsShell>
  );
}

/** Car Insurance Claims FAQs: short answers from the claim copy, then links to the fuller help on the site. Anchored at #faqs for the Claims menu. */
function ClaimsHelp() {
  const { help } = claimsPage;
  return (
    <section
      id={CLAIMS_FAQS_ID}
      aria-labelledby="claims-faqs"
      className="mt-12 scroll-mt-[calc(var(--nav-height,97px)+1.5rem)] border-t border-lighter-grey pt-10 md:mt-16 md:pt-12"
    >
      <div>
        <div>
          <h2 id="claims-faqs" className={cn(SECTION_TITLE, "mb-6")}>
            {help.title}
          </h2>
          <div>
            <Accordion type="single" collapsible>
              {help.faqs.map((faq) => (
                <AccordionItem key={faq.question} value={faq.question}>
                  <AccordionTrigger className="gap-4 text-left">{faq.question}</AccordionTrigger>
                  <AccordionContent>
                    <p>{faq.answer}</p>
                    {"link" in faq && faq.link && (
                      <p className="mt-2">
                        <Link href={faq.link.href} className="font-bold text-primary underline underline-offset-4">
                          {faq.link.label}
                        </Link>
                      </p>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {help.links.map((link) => (
                <li key={link.label} className="flex">
                  <a
                    href={link.href}
                    className="flex w-full flex-col rounded-card border border-lighter-grey p-4 no-underline hover:border-primary hover:opacity-100"
                  >
                    <span className="flex items-center gap-1.5 font-bold text-primary-dark">
                      {link.label}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                    <span className="mt-1 text-sm">{link.description}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
