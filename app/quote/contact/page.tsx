"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { QuoteField, QuoteStepActions } from "@/components/quote/quote-question";
import { nextQuoteStep, previousQuoteStep, quoteStep, quoteStepHref } from "@/lib/quote-flow";
import { useReportAnswers } from "@/lib/quote-progress";

/**
 * Checkout, part 1. A mock of the live contact details screen, enough to show the progress bar;
 * the live fields and wording still need capturing.
 */
export default function QuoteContactPage() {
  const router = useRouter();
  const [fields, setFields] = useState({ name: "", email: "", phone: "", address: "" });
  const set = (key: keyof typeof fields) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setFields((current) => ({ ...current, [key]: event.target.value }));

  useReportAnswers("contact", Object.values(fields).filter((value) => value.trim()).length);

  return (
    <div className="mt-[26px]">
      <h2 className="text-2xl leading-[1.2] font-bold">Your details</h2>
      <p className="mt-2 text-quote-muted">So we can send your policy documents and reach you if we need to.</p>
      <div className="mt-6 space-y-4">
        <QuoteField label="Full name" autoComplete="name" value={fields.name} onChange={set("name")} />
        <QuoteField label="Email" type="email" autoComplete="email" value={fields.email} onChange={set("email")} />
        <QuoteField label="Mobile number" type="tel" autoComplete="tel" value={fields.phone} onChange={set("phone")} />
        <QuoteField label="Home address" autoComplete="street-address" value={fields.address} onChange={set("address")} />
      </div>
      <QuoteStepActions
        nextLabel={quoteStep("contact").nextLabel}
        onNext={() => router.push(quoteStepHref(nextQuoteStep("contact").slug))}
        onBack={() => router.push(quoteStepHref(previousQuoteStep("contact").slug))}
      />
    </div>
  );
}
