"use client";

import { ChevronLeft, X } from "lucide-react";
import { Dialog, Tabs } from "radix-ui";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ClaimTypeDetails,
  GlassDetails,
  INSURANCE_PANEL,
  INSURANCE_TABS,
  INSURANCE_TILE,
  INSURANCE_TILE_GRID,
  INSURANCE_TILE_ICON,
  OnlineChecklist,
  type InsuranceTab,
} from "@/components/sections/claim-parts";
import { claimInfo } from "@/content/claims";
import { cn } from "@/lib/utils";

type Step = "choose" | "online" | "glass";
type Tab = InsuranceTab;

const TITLES: Record<Step, string> = {
  choose: claimInfo.title,
  online: claimInfo.checklistTitle,
  glass: claimInfo.glass.title,
};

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

                {(["mechanical", "credit", "gap"] as const).map((key) => (
                  <Tabs.Content key={key} value={key} className={INSURANCE_PANEL}>
                    <ClaimTypeDetails type={key} />
                  </Tabs.Content>
                ))}
              </Tabs.Root>
            </>
          )}

          {step === "online" && (
            <>
              <Dialog.Description className="mt-3">{claimInfo.checklistIntro}</Dialog.Description>
              <OnlineChecklist />
            </>
          )}

          {step === "glass" && (
            <>
              <Dialog.Description className="mt-3">{claimInfo.glass.intro}</Dialog.Description>
              <GlassDetails />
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
