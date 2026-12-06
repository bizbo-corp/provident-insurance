"use client";

import { X } from "lucide-react";
import { useState } from "react";
import { Dialog, Tabs } from "radix-ui";
import { INSURANCE_PANEL, INSURANCE_TABS, INSURANCE_TILE, INSURANCE_TILE_GRID, INSURANCE_TILE_ICON, type InsuranceTab } from "@/components/sections/claim-dialog";
import { RegoFinder, type RegoStage } from "@/components/sections/rego-finder";
import { Button } from "@/components/ui/button";
import { navH, quoteDialog, regoStageTitles } from "@/content/design-h";
import { cn } from "@/lib/utils";

/** The rego plate input inside the modal. */
const REGO_INPUT = 'input[id^="rego-"]';

/** Blurb and page for the three products quoted by phone, from the menu's Our Insurance list. */
const PHONE_PRODUCTS: Record<Exclude<InsuranceTab, "car">, { description: string; href: string }> = {
  mechanical: navH.insurance.items[1],
  credit: navH.insurance.items[2],
  gap: navH.insurance.items[3],
};

/**
 * Design H: "Get a quote" opens this instead of going straight to the quote form.
 * The same four tiles as the claims modal pick the product. Car insurance, the usual
 * pick, opens first with the rego finder; the other three are quoted by phone, with a
 * link to read more. `children` is the trigger button.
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
          // The tiles need the full width; a single step from the red card sits in a narrower modal. Either way the content fills it.
          className={cn(
            "fixed top-1/2 left-1/2 z-100 max-h-[90vh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-card bg-white p-6 text-dark-grey shadow-lg md:p-8",
            handedOver ? "max-w-xl" : "max-w-2xl",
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
              // Back on Car Insurance, the plate takes focus again, once its panel has rendered.
              onValueChange={(value) => {
                if (value !== "car") return;
                window.setTimeout(() => document.querySelector<HTMLInputElement>(`[role=dialog] ${REGO_INPUT}`)?.focus());
              }}
            >
              <Tabs.List className={INSURANCE_TILE_GRID}>
                {INSURANCE_TABS.map(({ id, label, Icon }) => (
                  <Tabs.Trigger key={id} value={id} className={INSURANCE_TILE}>
                    <Icon className={INSURANCE_TILE_ICON} strokeWidth={1.75} aria-hidden="true" />
                    <span>{label}</span>
                  </Tabs.Trigger>
                ))}
              </Tabs.List>

              <Tabs.Content value="car" className={INSURANCE_PANEL}>
                {/* Full width, so the plate and Search line up with the two columns of tiles above. */}
                <RegoFinder className="max-w-none" />
              </Tabs.Content>

              {(Object.keys(PHONE_PRODUCTS) as (keyof typeof PHONE_PRODUCTS)[]).map((id) => (
                <Tabs.Content key={id} value={id} className={INSURANCE_PANEL}>
                  <p>{PHONE_PRODUCTS[id].description}</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <Button asChild size="wide" className="px-5 text-center font-bold whitespace-nowrap">
                      <a href={quoteDialog.phoneHref}>
                        {quoteDialog.callLabel}
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="wide" className="text-center font-bold">
                      <a href={PHONE_PRODUCTS[id].href}>{quoteDialog.moreInfoLabel}</a>
                    </Button>
                  </div>
                </Tabs.Content>
              ))}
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
