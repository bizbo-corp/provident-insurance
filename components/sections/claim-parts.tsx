import { Mail, MapPin, type LucideIcon } from "lucide-react";
import { CarCoinIcon, ClaimShieldIcon, ClaimUmbrellaIcon, HandSpannerIcon } from "@/components/sections/claim-icons";
import { Button } from "@/components/ui/button";
import { claimInfo, type ClaimType, type GlassStepPart } from "@/content/claims";
import { cn } from "@/lib/utils";

/**
 * The pieces of claim content shared by the "Make a claim" modal and the /claims pages,
 * so both show the same markup from the same copy in content/claims.ts.
 */

export type InsuranceTab = ClaimType;

/** The four insurance tiles, shared by the claim modal and the claims pages so both pick a product the same way.
 * Four squares in a row, icon above label, two by two on phones. The modal is wide enough
 * that no label runs past two lines on a laptop or larger. */
export const INSURANCE_TABS: { id: InsuranceTab; label: string; Icon: LucideIcon }[] = [
  { id: "car", label: claimInfo.tabs.car.label, Icon: CarCoinIcon },
  { id: "mechanical", label: claimInfo.tabs.mechanical.label, Icon: HandSpannerIcon },
  { id: "credit", label: claimInfo.tabs.credit.label, Icon: ClaimUmbrellaIcon },
  { id: "gap", label: claimInfo.tabs.gap.label, Icon: ClaimShieldIcon },
];

export const INSURANCE_TILE =
  "group flex flex-col items-center justify-start gap-2 rounded-xl border border-lighter-grey bg-light-grey px-2.5 py-3.5 text-center text-base leading-snug font-bold text-dark-grey transition-colors hover:border-primary/50 hover:bg-white hover:opacity-100 data-[state=active]:border-primary data-[state=active]:bg-white data-[state=active]:text-primary-dark data-[state=active]:ring-1 data-[state=active]:ring-primary";
/** Each tile's content sits under a hairline, set apart from the tiles above. */
export const INSURANCE_PANEL = "mt-6 border-t border-lighter-grey pt-6 outline-none";
export const INSURANCE_TILE_GRID = "grid grid-cols-2 gap-2.5 sm:grid-cols-4";
/** Large, thin line icons, like the live claims page. */
export const INSURANCE_TILE_ICON_STROKE = 1;
export const INSURANCE_TILE_ICON = "size-10 shrink-0 md:size-11 text-primary-dark group-data-[state=active]:text-primary";

/** Numbered steps in red discs, each a line of plain, bold or linked text. */
export function Steps({ steps }: { steps: GlassStepPart[][] }) {
  return (
    <ol className="mt-4 space-y-3">
      {steps.map((parts, index) => (
        <li key={index} className="flex gap-3">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
            {index + 1}
          </span>
          <span className="pt-0.5">
            {parts.map((part, partIndex) => {
              if (!part.href) {
                return part.strong ? <strong key={partIndex}>{part.text}</strong> : part.text;
              }
              const external = part.href.startsWith("http");
              return (
                <a
                  key={partIndex}
                  href={part.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={cn(
                    "underline underline-offset-4",
                    part.strong ? "font-bold text-primary hover:opacity-75" : "text-dark-grey/70 hover:text-dark-grey",
                  )}
                >
                  {part.text}
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              );
            })}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Light-grey callout box for important rules and notes. */
export function NoteBox({ title, notes }: { title: string; notes: string[] }) {
  return (
    <div className="mt-5 rounded-card bg-light-grey p-4 text-sm">
      <h3 className="text-base font-bold">{title}</h3>
      <ul className="mt-1.5 list-outside list-disc space-y-1 pl-5">
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </div>
  );
}

/** Email and postal return options for Credit Insurance and GAP claim forms. */
export function FinanceReturnCards() {
  const { email, post, title } = claimInfo.financeReturn;
  return (
    <>
      <h3 className="mt-5 text-base font-bold md:text-base">{title}</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <a
          href={`mailto:${email.address}`}
          className="block rounded-card border border-lighter-grey p-4 no-underline hover:border-primary hover:opacity-100"
        >
          <span className="flex items-center gap-2 font-bold text-primary-dark">
            <Mail className="size-4" aria-hidden="true" />
            {email.label}
          </span>
          <span className="mt-1 block text-sm">
            {/* Breaks after the @ on narrow cards, rather than mid-word. */}
            {email.address.split("@")[0]}
            <wbr />@{email.address.split("@")[1]}
          </span>
        </a>
        <div className="rounded-card border border-lighter-grey p-4">
          <span className="flex items-center gap-2 font-bold text-primary-dark">
            <MapPin className="size-4" aria-hidden="true" />
            {post.label}
          </span>
          <address className="mt-1 text-sm not-italic">
            {post.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </div>
      </div>
    </>
  );
}

/** Mechanical Breakdown, Credit or GAP: the intro, numbered steps, return options and notes. */
export function ClaimTypeDetails({ type }: { type: "mechanical" | "credit" | "gap" }) {
  const content = claimInfo[type];
  return (
    <>
      <p>{content.intro}</p>
      <Steps steps={content.steps} />
      {type !== "mechanical" && <FinanceReturnCards />}
      <NoteBox title={content.noteTitle} notes={content.notes} />
    </>
  );
}

/** What to have ready, then the button out to the online claim form. Follows the checklist intro. */
export function OnlineChecklist() {
  return (
    <>
      <ul className="mt-3 list-outside list-disc space-y-1 pl-5">
        {claimInfo.checklist.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Button asChild variant="primary" size="wide" className="mt-6 w-full text-center">
        <a href={claimInfo.formHref} target="_blank" rel="noopener noreferrer">
          {claimInfo.formContinueLabel}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </Button>
    </>
  );
}

/** The glass claim steps and the dealership note. Follows the glass intro. */
export function GlassDetails() {
  return (
    <>
      <Steps steps={claimInfo.glass.steps} />
      <div className="mt-5 rounded-card bg-light-grey p-4 text-sm">
        <h3 className="text-base font-bold">{claimInfo.glass.dealerNote.title}</h3>
        <p className="mt-1">{claimInfo.glass.dealerNote.body}</p>
      </div>
    </>
  );
}
