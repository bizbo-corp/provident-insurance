"use client";

import { CalendarCheck, Car, ShoppingBag, ShoppingCart, User } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { QuoteStepper } from "@/components/quote/quote-stepper";
import { useFeature } from "@/components/variants/variant-provider";
import { quoteStepFromPathname } from "@/lib/quote-flow";
import { cn } from "@/lib/utils";

const STEP_ICONS = { car: Car, person: User, cart: ShoppingCart, history: CalendarCheck, bag: ShoppingBag };

/** Black header, unlabelled progress bar and step pill, as on the live quote app. */
export function QuoteShell({ children }: { children: React.ReactNode }) {
  const step = quoteStepFromPathname(usePathname());
  const Icon = STEP_ICONS[step.icon];
  const labelledSteps = useFeature("progress-steps");
  const neutral = useFeature("neutral-panels");
  const headerRef = useRef<HTMLElement>(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const observer = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting));
    observer.observe(header);
    return () => observer.disconnect();
  }, [labelledSteps]);
  return (
    <div data-surface="quote" className="min-h-screen bg-white text-quote-ink">
      {labelledSteps ? (
        <header ref={headerRef} className="bg-light-grey pt-5 pb-4">
          <div className="mx-auto w-full max-w-[784px] px-4 sm:px-6">
            {/* Same logo as the marketing site header. The SVG has padding, so it sits slightly into the header's spacing. */}
            <Image
              src="/images/header-logo.svg"
              alt="Provident Insurance"
              width={375}
              height={143}
              priority
              className="-my-3 -ml-[18px] block h-[72px] w-auto"
            />
            <QuoteStepper step={step} />
          </div>
        </header>
      ) : null}
      {labelledSteps && step.slug !== "cover" && (
        // Desktop only: once the header scrolls away, a slim copy of the bar stays at the top.
        // Not on the quote step, where the Back and Continue footer is the sticky element instead.
        <div
          aria-hidden="true"
          className={cn(
            "fixed inset-x-0 top-0 z-30 hidden bg-light-grey py-3 shadow-[0_1px_0_rgba(0,0,0,0.08)] transition-transform duration-200 motion-reduce:transition-none lg:block",
            stuck ? "translate-y-0" : "pointer-events-none -translate-y-full"
          )}
        >
          <div className="mx-auto w-full max-w-[784px] px-4 sm:px-6">
            <QuoteStepper step={step} compact />
          </div>
        </div>
      )}
      {!labelledSteps && (
        <header className="flex h-[76px] items-center justify-center bg-quote-ink">
          <Image src="/images/quote-header-logo.svg" alt="Provident Insurance" width={278} height={32} priority />
        </header>
      )}
      <main className="mx-auto w-full max-w-[784px] px-4 pb-16 sm:px-6">
        {/* Live shows this from the price onwards, through checkout. */}
        {step.group >= 2 && !labelledSteps && (
          <div
            className={cn(
              "mt-4 flex h-[51px] items-center gap-3 rounded-lg border px-4 text-sm",
              neutral ? "border-black/15 text-quote-ink" : "border-quote-accent/40 text-quote-accent"
            )}
          >
            <Car className="size-5" aria-hidden="true" />
            Your quote is ready to go
          </div>
        )}
        {!labelledSteps && (
          <div className="mt-4 py-2">
          <div className="h-2 overflow-hidden rounded bg-quote-track">
            <div className="h-full rounded bg-quote-accent" style={{ width: `${step.progress}%` }} />
          </div>
        </div>
        )}
        {!labelledSteps && !neutral && (
        <div className="mt-[33px] flex h-8 w-fit items-center gap-2 rounded-2xl bg-quote-accent px-2 text-[13px] font-bold text-white">
          <Icon className="size-6" aria-hidden="true" />
          {step.title}
        </div>
        )}
        {children}
      </main>
    </div>
  );
}
