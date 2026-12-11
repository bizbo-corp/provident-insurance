"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChoiceGroup, Question, QuoteNotice, QuoteStepActions } from "@/components/quote/quote-question";
import { previousQuoteStep, quoteStep, quoteStepHref } from "@/lib/quote-flow";
import { useReportAnswers } from "@/lib/quote-progress";

const FREQUENCY = [
  { value: "annually", label: "Annually" },
  { value: "monthly", label: "Monthly" },
];
const METHOD = [
  { value: "card", label: "Credit or debit card" },
  { value: "direct-debit", label: "Direct debit" },
];

/**
 * Checkout, part 3. A mock of the live payment screen: no payment fields, since the live app
 * hands card details to its payment provider.
 */
export default function QuotePaymentPage() {
  const router = useRouter();
  const [frequency, setFrequency] = useState<string | null>(null);
  const [method, setMethod] = useState<string | null>(null);
  useReportAnswers("payment", [frequency, method].filter(Boolean).length);

  return (
    <div className="mt-[26px]">
      <Question done={frequency !== null} title="How often would you like to pay?">
        <ChoiceGroup options={FREQUENCY} value={frequency} onChange={setFrequency} />
      </Question>
      <Question done={method !== null} title="How would you like to pay?" isLast>
        <ChoiceGroup options={METHOD} value={method} onChange={setMethod} />
        <QuoteNotice>
          <p>Your card or bank details go straight to our secure payment provider.</p>
        </QuoteNotice>
      </Question>
      <QuoteStepActions
        nextLabel={frequency && method ? quoteStep("payment").nextLabel : undefined}
        onNext={() => {}}
        onBack={() => router.push(quoteStepHref(previousQuoteStep("payment").slug))}
      />
    </div>
  );
}
