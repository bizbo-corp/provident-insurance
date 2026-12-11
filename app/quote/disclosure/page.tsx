"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChoiceGroup, Question, QuoteStepActions } from "@/components/quote/quote-question";
import { nextQuoteStep, previousQuoteStep, quoteStep, quoteStepHref } from "@/lib/quote-flow";
import { useReportAnswers } from "@/lib/quote-progress";

type YesNo = "yes" | "no";
const YES_NO = [
  { value: "yes" as const, label: "Yes" },
  { value: "no" as const, label: "No" },
];

/** Assumed wording: the live disclosure questions still need capturing. */
const QUESTIONS = [
  "In the last five years, has any driver had an accident, theft or claim?",
  "In the last five years, has any driver had a driving conviction or licence suspension?",
  "Has an insurer ever declined, cancelled or refused to renew insurance for any driver?",
];

/** Checkout, part 2. A mock of the live disclosure and driver history screen. */
export default function QuoteDisclosurePage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<(YesNo | null)[]>(QUESTIONS.map(() => null));
  useReportAnswers("disclosure", answers.filter((answer) => answer !== null).length);

  return (
    <div className="mt-[26px]">
      {QUESTIONS.map((title, index) => (
        <Question key={title} done={answers[index] !== null} title={title} isLast={index === QUESTIONS.length - 1}>
          <ChoiceGroup
            options={YES_NO}
            value={answers[index]}
            onChange={(value) => setAnswers((current) => current.map((answer, i) => (i === index ? value : answer)))}
          />
        </Question>
      ))}
      <QuoteStepActions
        nextLabel={quoteStep("disclosure").nextLabel}
        onNext={() => router.push(quoteStepHref(nextQuoteStep("disclosure").slug))}
        onBack={() => router.push(quoteStepHref(previousQuoteStep("disclosure").slug))}
      />
    </div>
  );
}
