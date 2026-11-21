"use client";

import { ChevronLeft, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { claimInfo } from "@/content/design-c";
import { cn } from "@/lib/utils";

type Step = "choose" | "online" | "glass";

const TITLES: Record<Step, string> = {
  choose: claimInfo.title,
  online: claimInfo.checklistTitle,
  glass: claimInfo.glass.title,
};

/**
 * Design C: a ghost "Make a claim" button. The first step offers, in order,
 * lodging online, a windscreen or glass claim, and calling. Choosing online or
 * glass swaps in a second step with what to have ready, or the glass process.
 */
export function ClaimDialog({
  trigger = "ghost",
  className,
}: {
  trigger?: "ghost" | "pill" | "text" | "outline" | "menuItem";
  className?: string;
}) {
  const [step, setStep] = useState<Step>("choose");

  return (
    <Dialog.Root onOpenChange={(open) => !open && setStep("choose")}>
      {trigger === "pill" ? (
        // Design E's car page: set apart at the foot of the panel, under a hairline, so the rego finder stays the main action.
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 border-t border-white/30 pt-6">
          <span className="text-sm text-white">{claimInfo.pillPrompt}</span>
          <Dialog.Trigger asChild>
            <Button variant="ghostWhite" size="small" className="px-5">
              {claimInfo.buttonLabel}
            </Button>
          </Dialog.Trigger>
        </div>
      ) : trigger === "menuItem" ? (
        // Design H: the first item in the header's Claims menu.
        <Dialog.Trigger asChild>
          <button type="button" className={cn("block w-full rounded-xl px-4 py-3 text-left hover:bg-light-grey", className)}>
            <span className="block font-bold text-primary-dark in-data-[menu=mobile]:text-dark-grey">{claimInfo.buttonLabel}</span>
            <span className="mt-0.5 block text-sm text-dark-grey">{claimInfo.menuDescription}</span>
          </button>
        </Dialog.Trigger>
      ) : trigger === "text" ? (
        // Design F's utility strip.
        <Dialog.Trigger asChild>
          <button type="button" className={cn("hover:underline", className)}>
            {claimInfo.buttonLabel}
          </button>
        </Dialog.Trigger>
      ) : trigger === "outline" ? (
        // Design F's pinned mobile action.
        <Dialog.Trigger asChild>
          <Button variant="outline" className={className}>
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
              <Dialog.Description asChild>
                <div className="mt-3 space-y-2">
                  {claimInfo.intro.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </Dialog.Description>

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
              <ol className="mt-4 space-y-3">
                {claimInfo.glass.steps.map((parts, index) => (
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
