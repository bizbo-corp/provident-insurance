"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ChoiceGroup,
  HelpLink,
  Question,
  QuoteField,
  QuoteNotice,
  QuoteStepActions,
} from "@/components/quote/quote-question";
import { QuoteNumber } from "@/components/quote/quote-summary";
import { nextQuoteStep, previousQuoteStep, quoteStep, quoteStepHref } from "@/lib/quote-flow";
import { useReportAnswers } from "@/lib/quote-progress";

const NO_YES = [
  { value: "no" as const, label: "No" },
  { value: "yes" as const, label: "Yes" },
];

/** Checkout, part 1: the live Contact Details screen. */
export default function QuoteContactPage() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [surname, setSurname] = useState("");
  const [samePostal, setSamePostal] = useState<"yes" | "no" | null>(null);
  const [postal, setPostal] = useState("");
  const [mobile, setMobile] = useState("");
  const [landline, setLandline] = useState("");
  const [email, setEmail] = useState("");

  const answers = [
    Boolean(firstName.trim() && surname.trim()),
    samePostal === "yes" || (samePostal === "no" && Boolean(postal.trim())),
    Boolean(mobile.trim()),
    email.includes("@"),
  ];
  useReportAnswers("contact", answers.filter(Boolean).length);

  return (
    <>
      <QuoteNumber />
      <div className="mt-[26px]">
        <Question done={answers[0]} title="First name and surname">
          <HelpLink />
          <QuoteField label="First name" autoComplete="given-name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          <QuoteField label="Surname" autoComplete="family-name" value={surname} onChange={(e) => setSurname(e.target.value)} />
        </Question>
        <Question done={answers[1]} title="Is your postal address the same as the overnight parking address?">
          <ChoiceGroup options={NO_YES} value={samePostal} onChange={setSamePostal} />
          {samePostal === "no" && (
            <QuoteField label="Postal address" autoComplete="street-address" value={postal} onChange={(e) => setPostal(e.target.value)} />
          )}
        </Question>
        <Question done={answers[2]} title="Phone number">
          <HelpLink />
          <p>Please include the country code if your phone number is not a NZ number.</p>
          <QuoteField label="Mobile number" type="tel" autoComplete="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} />
          <QuoteField label="Landline (optional)" type="tel" value={landline} onChange={(e) => setLandline(e.target.value)} />
        </Question>
        <Question done={answers[3]} title="Email address" isLast>
          <input
            aria-label="Email address"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-14 w-full rounded-lg border border-black/25 bg-white px-4 outline-none focus:border-quote-ink"
          />
          <QuoteNotice>
            <p>This is how you will receive your insurance documents for this policy</p>
          </QuoteNotice>
        </Question>
      </div>
      <QuoteStepActions
        nextLabel={quoteStep("contact").nextLabel}
        onNext={() => router.push(quoteStepHref(nextQuoteStep("contact").slug))}
        onBack={() => router.push(quoteStepHref(previousQuoteStep("contact").slug))}
      />
    </>
  );
}
