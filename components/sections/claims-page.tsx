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
} from "@/components/sections/claim-parts";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { CLAIMS_PATH, claimInfo, claimRoutes, claimsPage, type ClaimType } from "@/content/claims";
import { cn } from "@/lib/utils";

/**
 * The claims pages: the "Make a claim" modal laid out as pages, one address per screen, so a link
 * can take a customer straight to the step they need, and back and refresh keep their place.
 * Every word comes from content/claims.ts, the same source as the modal.
 */

/** The white card each claims page sits in, the width of the modal. */
function ClaimsCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-4xl rounded-card bg-white p-6 text-dark-grey shadow-lg md:p-8">{children}</div>
  );
}

function PageTitle({ children }: { children: React.ReactNode }) {
  return <h1 className="text-2xl font-bold text-primary-dark md:text-3xl">{children}</h1>;
}

/** The tinted band behind the card, then the help and FAQs below it. */
function ClaimsShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="bg-light-grey py-8 md:py-16">
        <Container>{children}</Container>
      </div>
      <ClaimsHelp />
    </>
  );
}

/**
 * /claims and its tile pages: the modal's first screen. Each tile is a link, so every insurance
 * type has its own address; car insurance is /claims itself.
 */
export function ClaimsLanding({ active }: { active: ClaimType }) {
  return (
    <ClaimsShell>
      <ClaimsCard>
        <PageTitle>{claimInfo.title}</PageTitle>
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
                    <Icon className={INSURANCE_TILE_ICON} strokeWidth={1.75} aria-hidden="true" />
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
              <Button asChild variant="primary" size="wide" className="mt-6 w-full text-center">
                <Link href={claimRoutes.online}>{claimInfo.formLabel}</Link>
              </Button>
              <Button asChild variant="outline" size="wide" className="mt-3 w-full text-center">
                <Link href={claimRoutes.glass}>{claimInfo.glass.buttonLabel}</Link>
              </Button>
              <p className="mt-6 border-t border-lighter-grey pt-4 text-center">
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
      </ClaimsCard>
    </ClaimsShell>
  );
}

/** A step of the car claim (lodge online, or windscreen), with a Back link to /claims. */
export function ClaimStep({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <ClaimsShell>
      <ClaimsCard>
        <Link href={CLAIMS_PATH} className="-ml-1 mb-2 inline-flex items-center gap-1 text-sm no-underline hover:underline">
          <ChevronLeft className="size-4" aria-hidden="true" />
          {claimsPage.backLabel}
        </Link>
        <PageTitle>{title}</PageTitle>
        <p className="mt-3">{intro}</p>
        {children}
      </ClaimsCard>
    </ClaimsShell>
  );
}

/** Claims help and FAQs: short answers from the claim copy, then links to the fuller help on the site. */
function ClaimsHelp() {
  const { help } = claimsPage;
  return (
    <section aria-labelledby="claims-help" className="py-12 md:py-16">
      <Container>
        <div className="mx-auto max-w-4xl">
          <h2 id="claims-help" className="section-heading mb-6">
            {help.title}
          </h2>
          <div>
            <Accordion type="single" collapsible>
              {help.faqs.map((faq) => (
                <AccordionItem key={faq.question} value={faq.question}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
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
      </Container>
    </section>
  );
}
