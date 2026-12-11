"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckCircle2, CircleUserRound, Pencil } from "lucide-react";
import { ChoiceGroup, Question, QuoteButton, QuoteStepActions } from "@/components/quote/quote-question";
import { QuoteNumber } from "@/components/quote/quote-summary";
import { disclosureQuestions, sampleCheckout } from "@/content/quote";
import { LIVE_ORIGIN } from "@/content/site";
import { nextQuoteStep, previousQuoteStep, quoteStep, quoteStepHref } from "@/lib/quote-flow";
import { useReportAnswers } from "@/lib/quote-progress";
import { cn } from "@/lib/utils";

type NoYes = "no" | "yes";
const NO_YES = [
  { value: "no" as const, label: "No" },
  { value: "yes" as const, label: "Yes" },
];

/** Checkout, part 2: the live Driver History screen, with the terms agreement. */
export default function QuoteDisclosurePage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<(NoYes | null)[]>(disclosureQuestions.map(() => null));
  const [agreed, setAgreed] = useState(false);
  useReportAnswers("disclosure", answers.filter((answer) => answer !== null).length + (agreed ? 1 : 0));

  return (
    <>
      <QuoteNumber />

      <section className="mt-10">
        <h2 className="flex items-center gap-3 text-2xl leading-[1.2] font-bold">
          <CircleUserRound className="size-7 shrink-0" aria-hidden="true" />
          {sampleCheckout.driver.name}
        </h2>
        <p className="mt-2 text-sm">{sampleCheckout.driver.summary}</p>
        <Link href="/quote/details" className="mt-4 inline-flex items-center gap-2 text-sm text-quote-muted">
          <Pencil className="size-4" aria-hidden="true" />
          Edit details
        </Link>
      </section>

      <div className="mt-14">
        {disclosureQuestions.map((title, index) => (
          <Question key={title} done={answers[index] !== null} title={title} isLast={index === disclosureQuestions.length - 1}>
            <ChoiceGroup
              options={NO_YES}
              value={answers[index]}
              onChange={(value) => setAnswers((current) => current.map((answer, i) => (i === index ? value : answer)))}
            />
          </Question>
        ))}
      </div>

      <section>
        <h2 className="text-2xl leading-[1.2] font-bold">Before you continue</h2>
        <p className="mt-1">
          We have set out our{" "}
          <a href={`${LIVE_ORIGIN}/terms-of-use`} target="_blank" rel="noopener noreferrer" className="text-quote-accent">
            terms and conditions
          </a>
          .
        </p>
        <p className="mt-4">
          It&rsquo;s important that you read these to understand the terms and conditions that apply to your purchase,
          including any promotional codes.
        </p>
        <p className="mt-4">
          I have read, understood, and accept the general terms and conditions,{" "}
          <a href={`${LIVE_ORIGIN}/privacy-statement`} target="_blank" rel="noopener noreferrer" className="text-quote-accent">
            privacy policy
          </a>{" "}
          and any applicable promotional terms
        </p>
        <QuoteButton
          variant="choice"
          aria-pressed={agreed}
          onClick={() => setAgreed((current) => !current)}
          className={cn(
            "mt-4 inline-flex h-12 w-full items-center justify-center gap-2",
            agreed ? "border-quote-success bg-quote-success text-white" : "border-transparent bg-quote-track"
          )}
        >
          Yes, I agree
          <CheckCircle2 className="size-5" aria-hidden="true" />
        </QuoteButton>
      </section>

      <QuoteStepActions
        nextLabel={quoteStep("disclosure").nextLabel}
        onNext={() => router.push(quoteStepHref(nextQuoteStep("disclosure").slug))}
        onBack={() => router.push(quoteStepHref(previousQuoteStep("disclosure").slug))}
      />
    </>
  );
}
