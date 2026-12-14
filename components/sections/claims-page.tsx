import { ArrowRight, ChevronRight, Phone } from "lucide-react";
import { Container } from "@/components/layout/container";
import {
  ClaimTypeDetails,
  GlassDetails,
  INSURANCE_TABS,
  INSURANCE_TILE,
  INSURANCE_TILE_GRID,
  INSURANCE_TILE_ICON,
  OnlineChecklist,
} from "@/components/sections/claim-parts";
import { ClaimsNav } from "@/components/sections/claims-nav";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CLAIM_SECTIONS, claimInfo, claimsPage, type ClaimSection } from "@/content/claims";
import { cn } from "@/lib/utils";

/**
 * The claims page: what's in the "Make a claim" modal, laid out as one ordinary page with the
 * claims FAQs at the foot. Each part has an anchor (see CLAIM_SECTIONS), so a link can take a
 * customer straight to it. Every word comes from content/claims.ts, the same source as the modal.
 */

/** Sections clear the fixed header when jumped to. */
const SECTION = "scroll-mt-[calc(var(--nav-height,97px)+1.5rem)] border-t border-lighter-grey pt-10 first:border-t-0 first:pt-0";
const H2 = "text-2xl font-bold text-dark-grey md:text-3xl";

function ClaimSectionBlock({
  section,
  title,
  children,
}: {
  section: ClaimSection;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={CLAIM_SECTIONS[section]} aria-labelledby={`${CLAIM_SECTIONS[section]}-title`} className={SECTION}>
      <h2 id={`${CLAIM_SECTIONS[section]}-title`} className={H2}>
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

/** Title, who handles claims, then a tile for each kind of insurance that jumps to its section. */
function ClaimsIntro() {
  const tileSection: Record<(typeof INSURANCE_TABS)[number]["id"], ClaimSection> = {
    car: "car",
    mechanical: "mechanical",
    credit: "credit",
    gap: "gap",
  };
  return (
    <div className="bg-light-grey py-10 md:py-16">
      <Container>
        <h1 className="text-3xl font-bold text-dark-grey md:text-5xl">{claimInfo.title}</h1>
        <div className="mt-4 max-w-3xl space-y-2 md:text-lg">
          {claimInfo.intro.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        {/* The two other ways in, straight after the intro so they stay above the fold on phones: talk to someone, or read the FAQs. */}
        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-8">
          <p>
            {claimInfo.callPrompt}{" "}
            <a href={claimInfo.phoneHref} className="inline-flex items-center gap-1 font-bold text-primary underline underline-offset-4">
              <Phone className="size-4" aria-hidden="true" />
              {claimInfo.callLabel}
            </a>
          </p>
          <p>
            {claimsPage.faqPrompt}{" "}
            <a
              href={`#${CLAIM_SECTIONS.faqs}`}
              className="inline-flex items-center gap-0.5 font-bold text-primary underline underline-offset-4"
            >
              {claimsPage.faqLink}
              <ChevronRight className="size-4" aria-hidden="true" />
            </a>
          </p>
        </div>

        <h2 className="mt-8 text-lg font-bold md:text-xl">{claimsPage.chooseLabel}</h2>
        <ul className={cn(INSURANCE_TILE_GRID, "mt-3 lg:max-w-4xl")}>
          {INSURANCE_TABS.map(({ id, label, Icon }) => (
            <li key={id} className="flex">
              <a
                href={`#${CLAIM_SECTIONS[tileSection[id]]}`}
                className={cn(INSURANCE_TILE, "w-full bg-white no-underline")}
              >
                <Icon className={INSURANCE_TILE_ICON} strokeWidth={1.75} aria-hidden="true" />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>

      </Container>
    </div>
  );
}

function ClaimsFaqs() {
  const { help } = claimsPage;
  return (
    <ClaimSectionBlock section="faqs" title={help.title}>
      <Accordion type="single" collapsible>
        {help.faqs.map((faq) => (
          <AccordionItem key={faq.question} value={faq.question}>
            <AccordionTrigger className="gap-4 text-left">{faq.question}</AccordionTrigger>
            <AccordionContent>
              <p>{faq.answer}</p>
              {"link" in faq && faq.link && (
                <p className="mt-2">
                  <a href={faq.link.href} className="font-bold text-primary underline underline-offset-4">
                    {faq.link.label}
                  </a>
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
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </span>
              <span className="mt-1 text-sm">{link.description}</span>
            </a>
          </li>
        ))}
      </ul>
    </ClaimSectionBlock>
  );
}

export function ClaimsPageContent() {
  return (
    <>
      <ClaimsIntro />
      <Container className="py-10 md:py-16">
        <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
          <ClaimsNav />
          <div className="max-w-3xl space-y-10">
            <ClaimSectionBlock section="car" title={claimsPage.car.title}>
              <h3 className="text-lg font-bold">{claimsPage.car.lodgeTitle}</h3>
              <p className="mt-2">{claimInfo.checklistIntro}</p>
              <OnlineChecklist />
            </ClaimSectionBlock>

            <ClaimSectionBlock section="glass" title={claimInfo.glass.title}>
              <p>{claimInfo.glass.intro}</p>
              <GlassDetails />
            </ClaimSectionBlock>

            {(["mechanical", "credit", "gap"] as const).map((type) => (
              <ClaimSectionBlock key={type} section={type} title={`${claimInfo.tabs[type].label} claims`}>
                <ClaimTypeDetails type={type} />
              </ClaimSectionBlock>
            ))}

            <ClaimsFaqs />
          </div>
        </div>
      </Container>
    </>
  );
}
