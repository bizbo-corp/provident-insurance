"use client";

import { Car, ChevronLeft, Mail, MapPin, ShieldCheck, Umbrella, Wrench, X } from "lucide-react";
import { Dialog, Tabs } from "radix-ui";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { claimInfo, type GlassStepPart } from "@/content/design-c";
import { cn } from "@/lib/utils";

type Step = "choose" | "online" | "glass";
export type InsuranceTab = "car" | "mechanical" | "credit" | "gap";
type Tab = InsuranceTab;

const TITLES: Record<Step, string> = {
  choose: claimInfo.title,
  online: claimInfo.checklistTitle,
  glass: claimInfo.glass.title,
};

/** The four insurance tiles, shared with the quote modal so both pick a product the same way.
 * Four squares in a row, icon above label, two by two on phones. The modal is wide enough
 * that no label runs past two lines on a laptop or larger. */
export const INSURANCE_TABS: { id: InsuranceTab; label: string; Icon: typeof Car }[] = [
  { id: "car", label: claimInfo.tabs.car.label, Icon: Car },
  { id: "mechanical", label: claimInfo.tabs.mechanical.label, Icon: Wrench },
  { id: "credit", label: claimInfo.tabs.credit.label, Icon: Umbrella },
  { id: "gap", label: claimInfo.tabs.gap.label, Icon: ShieldCheck },
];

export const INSURANCE_TILE =
  "group flex flex-col items-center justify-start gap-2 rounded-xl border border-lighter-grey bg-light-grey px-2.5 py-3.5 text-center text-base leading-snug font-bold text-dark-grey transition-colors hover:border-primary/50 hover:bg-white hover:opacity-100 data-[state=active]:border-primary data-[state=active]:bg-white data-[state=active]:text-primary-dark data-[state=active]:ring-1 data-[state=active]:ring-primary";
/** Each tile's content sits under a hairline, set apart from the tiles above. */
export const INSURANCE_PANEL = "mt-6 border-t border-lighter-grey pt-6 outline-none";
export const INSURANCE_TILE_GRID = "grid grid-cols-2 gap-2.5 sm:grid-cols-4";
export const INSURANCE_TILE_ICON = "size-7 shrink-0 text-primary-dark group-data-[state=active]:text-primary";

/** Numbered steps in red discs, each a line of plain, bold or linked text. */
function Steps({ steps }: { steps: GlassStepPart[][] }) {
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
function NoteBox({ title, notes }: { title: string; notes: string[] }) {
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
function FinanceReturnCards() {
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

/**
 * "Make a claim", with graphical icon tabs for every type of Provident insurance.
 * Defaults to Car insurance when opened. Car insurance offers lodging online,
 * windscreen or glass claims, and phone/third-party contact; the other three tabs
 * show their step-by-step claim instructions directly.
 */
export function ClaimDialog({
  trigger = "ghost",
  className,
}: {
  /** `button` is the outline pill used as the secondary action in the phone menu. */
  trigger?: "ghost" | "menuItem" | "button";
  className?: string;
}) {
  const [step, setStep] = useState<Step>("choose");
  const [tab, setTab] = useState<Tab>("car");

  return (
    <Dialog.Root
      onOpenChange={(open) => {
        if (open) {
          setStep("choose");
          setTab("car");
          return;
        }
        setStep("choose");
        setTab("car");
      }}
    >
      {trigger === "menuItem" ? (
        // Design H: the first item in the header's Claims menu.
        <Dialog.Trigger asChild>
          <button
            type="button"
            className={cn("block w-full rounded-xl px-4 py-3 text-left hover:bg-light-grey", className)}
          >
            <span className="block font-bold text-dark-grey">
              {claimInfo.buttonLabel}
            </span>
            <span className="mt-0.5 block text-sm text-dark-grey">{claimInfo.menuDescription}</span>
          </button>
        </Dialog.Trigger>
      ) : trigger === "button" ? (
        <Dialog.Trigger asChild>
          <Button variant="outline" size="wide" className={cn("w-full font-bold", className)}>
            {claimInfo.buttonLabel}
          </Button>
        </Dialog.Trigger>
      ) : (
        <Dialog.Trigger asChild>
          <Button variant="ghostWhite" size="wide" className="mt-3 sm:mt-0">
            {claimInfo.buttonLabel}
          </Button>
        </Dialog.Trigger>
      )}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-100 bg-black/40 backdrop-blur-sm" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-100 max-h-[90vh] w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-card bg-white p-6 text-dark-grey shadow-lg md:p-8">
          {step !== "choose" && (
            <button
              type="button"
              onClick={() => setStep("choose")}
              className="-ml-1 mb-2 inline-flex items-center gap-1 text-sm hover:underline"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
              {claimInfo.backLabel}
            </button>
          )}
          <Dialog.Title className="pr-8 text-2xl font-bold text-primary-dark">{TITLES[step]}</Dialog.Title>

          {step === "choose" && (
            <>
              <Dialog.Description className="sr-only">{claimInfo.menuDescription}</Dialog.Description>
              <Tabs.Root value={tab} onValueChange={(value) => setTab(value as Tab)} className="mt-4">
                <Tabs.List className={INSURANCE_TILE_GRID}>
                  {INSURANCE_TABS.map(({ id, label, Icon }) => (
                    <Tabs.Trigger
                      key={id}
                      value={id}
                      className={INSURANCE_TILE}
                    >
                      <Icon
                        className={INSURANCE_TILE_ICON}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{label}</span>
                    </Tabs.Trigger>
                  ))}
                </Tabs.List>

                <Tabs.Content value="car" className={INSURANCE_PANEL}>
                  <div className="space-y-2">
                    {claimInfo.intro.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                  <Button variant="primary" size="wide" className="mt-6 w-full" onClick={() => setStep("online")}>
                    {claimInfo.formLabel}
                  </Button>
                  <Button variant="outline" size="wide" className="mt-3 w-full" onClick={() => setStep("glass")}>
                    {claimInfo.glass.buttonLabel}
                  </Button>
                  <p className="mt-6 border-t border-lighter-grey pt-4 text-center">
                    {claimInfo.callPrompt}{" "}
                    <a href={claimInfo.phoneHref} className="font-bold text-primary underline underline-offset-4">
                      {claimInfo.callLabel}
                    </a>
                  </p>
                </Tabs.Content>

                <Tabs.Content value="mechanical" className={INSURANCE_PANEL}>
                  <p>{claimInfo.mechanical.intro}</p>
                  <Steps steps={claimInfo.mechanical.steps} />
                  <NoteBox title={claimInfo.mechanical.noteTitle} notes={claimInfo.mechanical.notes} />
                </Tabs.Content>

                {(["credit", "gap"] as const).map((key) => {
                  const content = claimInfo[key];
                  return (
                    <Tabs.Content key={key} value={key} className={INSURANCE_PANEL}>
                      <p>{content.intro}</p>
                      <Steps steps={content.steps} />
                      <FinanceReturnCards />
                      <NoteBox title={content.noteTitle} notes={content.notes} />
                    </Tabs.Content>
                  );
                })}
              </Tabs.Root>
            </>
          )}

          {step === "online" && (
            <>
              <Dialog.Description className="mt-3">{claimInfo.checklistIntro}</Dialog.Description>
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
          )}

          {step === "glass" && (
            <>
              <Dialog.Description className="mt-3">{claimInfo.glass.intro}</Dialog.Description>
              <Steps steps={claimInfo.glass.steps} />
              <div className="mt-5 rounded-card bg-light-grey p-4 text-sm">
                <h3 className="text-base font-bold">{claimInfo.glass.dealerNote.title}</h3>
                <p className="mt-1">{claimInfo.glass.dealerNote.body}</p>
              </div>
            </>
          )}

          <Dialog.Close
            aria-label={claimInfo.closeLabel}
            className="absolute top-4 right-4 rounded-full p-2 hover:bg-light-grey"
          >
            <X className="size-5" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
