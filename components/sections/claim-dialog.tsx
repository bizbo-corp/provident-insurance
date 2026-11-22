"use client";

import { ChevronLeft, Mail, MapPin, Phone, X } from "lucide-react";
import { Dialog, Tabs } from "radix-ui";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { claimInfo, type GlassStepPart } from "@/content/design-c";
import { cn } from "@/lib/utils";

type Step = "choose" | "online" | "glass" | "mechanical" | "finance";
type Tab = "car" | "other";

const { other } = claimInfo;

const TITLES: Record<Step, string> = {
  choose: claimInfo.title,
  online: claimInfo.checklistTitle,
  glass: claimInfo.glass.title,
  mechanical: other.mechanical.title,
  finance: other.finance.title,
};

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
            {parts.map((part) =>
              part.href ? (
                <a
                  key={part.text}
                  href={part.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dark-grey/70 underline underline-offset-4 hover:text-dark-grey"
                >
                  {part.text}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : part.strong ? (
                <strong key={part.text}>{part.text}</strong>
              ) : (
                part.text
              ),
            )}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** The phone number as the main action: large, tappable, Provident Claims named above it. */
function CallCard({ className }: { className?: string }) {
  return (
    <a
      href={claimInfo.phoneHref}
      className={cn(
        "flex items-center gap-4 rounded-card bg-light-grey p-4 no-underline hover:bg-lighter-grey/60 hover:opacity-100",
        className,
      )}
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-white">
        <Phone className="size-5" aria-hidden="true" />
      </span>
      <span>
        <span className="block text-sm">{other.callTitle}</span>
        <span className="block text-2xl leading-tight font-bold text-dark-grey">{claimInfo.phone}</span>
      </span>
    </a>
  );
}

/**
 * "Make a claim", with tabs as in the quote pop-up. Car insurance offers, in order,
 * lodging online, a windscreen or glass claim, and calling; choosing online or glass
 * swaps in what to have ready, or the glass process. Other insurance leads with the
 * Provident Claims number, then the mechanical breakdown steps or the CreditCare
 * and GAP claim form.
 */
export function ClaimDialog({ trigger = "ghost", className }: { trigger?: "ghost" | "menuItem"; className?: string }) {
  const [step, setStep] = useState<Step>("choose");
  // Kept when stepping in and back, so Back returns to the tab you were on.
  const [tab, setTab] = useState<Tab>("car");

  return (
    <Dialog.Root
      onOpenChange={(open) => {
        if (open) return;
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
            <span className="block font-bold text-primary-dark in-data-[menu=mobile]:text-dark-grey">
              {claimInfo.buttonLabel}
            </span>
            <span className="mt-0.5 block text-sm text-dark-grey">{claimInfo.menuDescription}</span>
          </button>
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
        <Dialog.Content className="fixed top-1/2 left-1/2 z-100 max-h-[90vh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-card bg-white p-6 text-dark-grey shadow-lg md:p-8">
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
                <Tabs.List className="flex gap-6 border-b border-lighter-grey">
                  {(
                    [
                      ["car", claimInfo.carTab],
                      ["other", claimInfo.otherTab],
                    ] as const
                  ).map(([value, label]) => (
                    <Tabs.Trigger
                      key={value}
                      value={value}
                      className="-mb-px border-b-[3px] border-transparent pb-2 font-bold text-dark-grey/60 hover:text-dark-grey data-[state=active]:border-primary data-[state=active]:text-dark-grey"
                    >
                      {label}
                    </Tabs.Trigger>
                  ))}
                </Tabs.List>

                <Tabs.Content value="car" className="pt-5 outline-none">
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

                <Tabs.Content value="other" className="pt-5 outline-none">
                  <p>{other.intro}</p>
                  <CallCard className="mt-5" />
                  <Button variant="outline" size="wide" className="mt-5 w-full" onClick={() => setStep("mechanical")}>
                    {other.mechanical.buttonLabel}
                  </Button>
                  <Button variant="outline" size="wide" className="mt-3 w-full" onClick={() => setStep("finance")}>
                    {other.finance.buttonLabel}
                  </Button>
                </Tabs.Content>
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

          {step === "mechanical" && (
            <>
              <Dialog.Description className="sr-only">{other.mechanical.title}</Dialog.Description>
              <Steps steps={other.mechanical.steps} />
              <div className="mt-5 rounded-card bg-light-grey p-4 text-sm">
                <h3 className="text-base font-bold">{other.mechanical.noteTitle}</h3>
                <ul className="mt-1 list-outside list-disc space-y-1 pl-5">
                  {other.mechanical.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
              <CallCard className="mt-5" />
            </>
          )}

          {step === "finance" && (
            <>
              <Dialog.Description className="mt-3">{other.finance.lodge}</Dialog.Description>
              <CallCard className="mt-4" />
              <h3 className="mt-6 text-base font-bold md:text-base">{other.finance.returnTitle}</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <a
                  href={`mailto:${other.finance.email.address}`}
                  className="block rounded-card border border-lighter-grey p-4 no-underline hover:border-primary hover:opacity-100"
                >
                  <span className="flex items-center gap-2 font-bold text-primary-dark">
                    <Mail className="size-4" aria-hidden="true" />
                    {other.finance.email.label}
                  </span>
                  <span className="mt-1 block text-sm">
                    {/* Breaks after the @ on narrow cards, rather than mid-word. */}
                    {other.finance.email.address.split("@")[0]}
                    <wbr />@{other.finance.email.address.split("@")[1]}
                  </span>
                </a>
                <div className="rounded-card border border-lighter-grey p-4">
                  <span className="flex items-center gap-2 font-bold text-primary-dark">
                    <MapPin className="size-4" aria-hidden="true" />
                    {other.finance.post.label}
                  </span>
                  <address className="mt-1 text-sm not-italic">
                    {other.finance.post.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
              <p className="mt-4 text-sm text-dark-grey/80">{other.finance.note}</p>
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
