"use client";

import { Check, PlusCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { QuoteStepActions } from "@/components/quote/quote-question";
import { QuoteInclusions, QuoteNumber } from "@/components/quote/quote-summary";
import { sampleCheckout } from "@/content/quote";
import { previousQuoteStep, quoteStep, quoteStepHref } from "@/lib/quote-flow";
import { useReportAnswers } from "@/lib/quote-progress";
import { cn } from "@/lib/utils";

type Method = "direct-debit" | "credit-card";
const { price } = sampleCheckout;

const METHODS: { value: Method; label: string }[] = [
  { value: "direct-debit", label: "Direct debit" },
  { value: "credit-card", label: "Credit card" },
];

/** Direct debit options are from the live app. The card options are assumed: annual or monthly. */
const FREQUENCIES: Record<Method, { value: string; label: string; amount: string; per: string }[]> = {
  "direct-debit": [
    { value: "fortnightly", label: "Fortnightly", amount: `${price.fortnightly}*`, per: "fortnight" },
    { value: "monthly", label: "Monthly", amount: `${price.monthly}*`, per: "month" },
  ],
  "credit-card": [
    { value: "annually", label: "Annually", amount: `${price.dollars}${price.cents}`, per: "year" },
    { value: "monthly", label: "Monthly", amount: `${price.monthly}*`, per: "month" },
  ],
};

/** Checkout, part 3: the live Checkout screen, with the cover summary and how to pay. */
export default function QuotePaymentPage() {
  const router = useRouter();
  const [method, setMethod] = useState<Method | null>(null);
  const [frequency, setFrequency] = useState<string | null>(null);
  useReportAnswers("payment", (method ? 1 : 0) + (frequency ? 1 : 0));

  return (
    <>
      <QuoteNumber />

      <section className="mt-10">
        <h2 className="text-2xl leading-[1.2] font-bold">Your selected cover</h2>
        <div className="mt-6 rounded-lg bg-quote-track px-4 py-8 text-center">
          <p className="text-2xl font-bold">Comprehensive</p>
          <p className="mt-4 inline-flex items-start">
            <span className="text-6xl leading-none sm:text-7xl">{price.dollars}</span>
            <span className="mt-2 ml-2 text-left text-sm leading-tight font-bold">
              {price.cents}
              <br />/ year
            </span>
          </p>
          <p className="mt-4 text-sm text-quote-muted">
            or {price.monthly} per month
            <br />
            or {price.fortnightly} per fortnight
          </p>
        </div>
        <ul>
          {sampleCheckout.policy.map((line) => (
            <li key={line} className="border-b border-black/10 py-4">{line}</li>
          ))}
          <li className="flex items-center gap-2 border-b border-black/10 py-4 text-quote-accent">
            <PlusCircle className="size-4 shrink-0" aria-hidden="true" />
            {sampleCheckout.addOn}
          </li>
        </ul>
      </section>

      <QuoteInclusions tierName="Comprehensive" addOns={[sampleCheckout.addOn.toLowerCase()]} />

      <section className="mt-12">
        <h2 className="text-2xl leading-[1.2] font-bold">Would you like to pay by Direct Debit or Credit Card?</h2>
        <div className="mt-6 grid grid-cols-2 gap-4">
          {METHODS.map((option) => {
            const selected = method === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setMethod(option.value);
                  setFrequency(null);
                }}
                className={cn(
                  "relative h-14 rounded-lg border font-bold",
                  selected ? "border-quote-accent bg-quote-notice text-quote-ink" : "border-black/15 text-quote-muted"
                )}
              >
                {option.label}
                {selected && (
                  <span className="absolute top-2 right-2 grid size-6 place-items-center rounded-full bg-quote-accent text-white">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {method && (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FREQUENCIES[method].map((option) => {
              const selected = frequency === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFrequency(option.value)}
                  className={cn(
                    "rounded-lg border p-4 text-left",
                    selected ? "border-quote-accent bg-quote-notice" : "border-black/15"
                  )}
                >
                  <span className="block font-bold">{option.label}</span>
                  <span className="mt-2 block">
                    {option.amount} <span className="text-sm font-bold text-quote-muted">/ {option.per}</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      <QuoteStepActions
        nextLabel={method && frequency ? quoteStep("payment").nextLabel : undefined}
        onNext={() => {}}
        onBack={() => router.push(quoteStepHref(previousQuoteStep("payment").slug))}
      />
    </>
  );
}
