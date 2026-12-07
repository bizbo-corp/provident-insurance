"use client";

import { ArrowRight, X } from "lucide-react";
import { useState } from "react";
import { Dialog, Tabs } from "radix-ui";
import { RegoFinder, type RegoStage } from "@/components/sections/rego-finder";
import { Button } from "@/components/ui/button";
import { quoteDialog, regoStageTitles } from "@/content/design-h";
import { cn } from "@/lib/utils";

/** The rego plate input inside the modal. */
const REGO_INPUT = 'input[id^="rego-"]';


/**
 * Design H: "Get a quote" opens this instead of going straight to the quote form.
 * Car insurance, the usual pick, opens first with the rego finder. "More insurance"
 * lists the other products. `children` is the trigger button.
 */
export function QuoteDialog({
  children,
  open,
  onOpenChange,
  initialRego,
  initialManual = false,
}: {
  children?: React.ReactNode;
  /** Controlled use, such as the red card opening it with a rego already searched. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  initialRego?: string;
  /** Opens on the car's details, from the red card's "Enter make and model". */
  initialManual?: boolean;
}) {
  const [stage, setStage] = useState<RegoStage>("search");
  const handedOver = Boolean(initialRego) || initialManual;
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {children && <Dialog.Trigger asChild>{children}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-100 bg-black/40 backdrop-blur-sm" />
        <Dialog.Content
          // Arriving with a car already found: put focus on "Confirm and proceed", the one thing to do next.
          onOpenAutoFocus={(event) => {
            const content = event.currentTarget as HTMLElement | null;
            const confirm = content?.querySelector<HTMLElement>("[data-confirm-car]");
            if (initialRego && confirm) {
              event.preventDefault();
              confirm.focus();
              return;
            }
            // Otherwise start on the rego plate, so people can type straight away.
            const plate = content?.querySelector<HTMLInputElement>(REGO_INPUT);
            if (!plate) return;
            event.preventDefault();
            plate.focus();
          }}
          // Sized for one column of content, which fills it.
          className={cn(
            "fixed top-1/2 left-1/2 z-100 max-h-[90vh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-card bg-white p-6 text-dark-grey shadow-lg md:p-8",
            "max-w-xl",
          )}>
          {handedOver ? (
            // From the car page's red card, with a rego searched or make and model chosen: no tabs, and a title
            // for each stage, such as "Is this your car?" or "Which one is your car?".
            <>
              <Dialog.Title className="pr-8 text-2xl font-bold text-primary-dark">
                {stage === "search" ? quoteDialog.title : regoStageTitles[stage]}
              </Dialog.Title>
              <Dialog.Description className="sr-only">{quoteDialog.carTab}</Dialog.Description>
              <div className="mt-5">
                <RegoFinder
                  className="max-w-none"
                  key={initialRego ?? "manual"}
                  initialRego={initialRego}
                  initialManual={initialManual}
                  onStageChange={setStage}
                  titled
                />
              </div>
            </>
          ) : (
            <>
            <Dialog.Title className="pr-8 text-2xl font-bold text-primary-dark">{quoteDialog.title}</Dialog.Title>
            <Dialog.Description className="sr-only">{quoteDialog.carTab}</Dialog.Description>

<Tabs.Root
              defaultValue="car"
              className="mt-4"
              // Back on Car insurance, the plate takes focus again, once its panel has rendered.
              onValueChange={(value) => {
                if (value !== "car") return;
                window.setTimeout(() => document.querySelector<HTMLInputElement>(`[role=dialog] ${REGO_INPUT}`)?.focus());
              }}
            >
              <Tabs.List className="flex gap-6 border-b border-lighter-grey">
                {[
                  ["car", quoteDialog.carTab],
                  ["other", quoteDialog.otherTab],
                ].map(([value, label]) => (
                  <Tabs.Trigger
                    key={value}
                    value={value}
                    className="-mb-px border-b-[3px] border-transparent pb-2 font-bold text-dark-grey/60 hover:text-dark-grey data-[state=active]:border-primary data-[state=active]:text-dark-grey"
                  >
                    {label}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>

              <Tabs.Content value="car" className="pt-6 outline-none">
                <RegoFinder className="max-w-none" />
              </Tabs.Content>

              <Tabs.Content value="other" className="pt-6 outline-none">
                <p>{quoteDialog.otherIntro}</p>
                <ul className="mt-4 space-y-3">
                  {quoteDialog.otherProducts.map((product) => (
                    <li key={product.href}>
                      <a
                        href={product.href}
                        className="group block rounded-card border border-lighter-grey p-4 no-underline hover:border-primary hover:opacity-100"
                      >
                        <span className="block font-bold text-primary-dark">{product.title}</span>
                        <span className="mt-1 line-clamp-2 text-sm">{product.body}</span>
                        <span className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-primary">
                          {quoteDialog.moreLabel}
                          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Tabs.Content>
            </Tabs.Root>
            </>
          )}

          <Dialog.Close
            aria-label={quoteDialog.closeLabel}
            className="absolute top-4 right-4 rounded-full p-2 hover:bg-light-grey"
          >
            <X className="size-5" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** A "Get a quote" button that opens the quote modal. */
export function QuoteDialogButton({
  variant = "primary",
  className,
  label = quoteDialog.buttonLabel,
}: {
  variant?: "primary" | "white";
  className?: string;
  label?: string;
}) {
  return (
    <QuoteDialog>
      <Button variant={variant} size="wide" className={className}>
        {label}
      </Button>
    </QuoteDialog>
  );
}

/**
 * The red card's rego finder. A search opens the quote modal with that rego already
 * looked up, so the result and next steps appear there rather than in the card.
 * "Enter make and model" opens the modal on the car's details, rather than in the card.
 */
export function HeroRegoFinder() {
  // What the red card hands to the modal: a rego to look up, or "make and model" to fill in there.
  const [handed, setHanded] = useState<{ rego?: string; manual?: boolean } | null>(null);
  return (
    <>
      <RegoFinder tone="onRed" onFind={(rego) => setHanded({ rego })} onManual={() => setHanded({ manual: true })} />
      <QuoteDialog
        open={handed !== null}
        onOpenChange={(open) => !open && setHanded(null)}
        initialRego={handed?.rego}
        initialManual={handed?.manual}
      />
    </>
  );
}
