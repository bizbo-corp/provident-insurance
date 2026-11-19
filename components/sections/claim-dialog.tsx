"use client";

import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import { Button } from "@/components/ui/button";
import { claimInfo } from "@/content/design-c";

/** Design C: a ghost "Make a claim" button that opens the claims phone number and what to have ready. */
export function ClaimDialog() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button variant="ghostWhite" size="wide" className="mt-3 sm:mt-0">
          {claimInfo.buttonLabel}
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-100 bg-black/50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-100 max-h-[90vh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-card bg-white p-6 text-dark-grey shadow-lg md:p-8">
          <Dialog.Title className="pr-8 text-2xl font-bold text-primary-dark">{claimInfo.title}</Dialog.Title>
          <Dialog.Description asChild>
            <div className="mt-3 space-y-2">
              {claimInfo.intro.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </Dialog.Description>

          <Button asChild variant="primary" size="wide" className="mt-6 w-full text-center">
            <a href={claimInfo.phoneHref}>{claimInfo.callLabel}</a>
          </Button>

          <h3 className="mt-6 text-lg font-bold">{claimInfo.checklistTitle}</h3>
          <ul className="mt-2 list-inside list-disc space-y-1">
            {claimInfo.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <Button asChild variant="outline" size="wide" className="mt-6 w-full text-center">
            <a href={claimInfo.formHref} target="_blank" rel="noopener noreferrer">
              {claimInfo.formLabel}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>

          <div className="mt-6 rounded-card bg-light-grey p-4">
            <h3 className="text-lg font-bold">{claimInfo.glass.title}</h3>
            <p className="mt-1">{claimInfo.glass.body}</p>
          </div>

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
