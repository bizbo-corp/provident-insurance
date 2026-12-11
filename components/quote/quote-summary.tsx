import { CheckCircle2, Download } from "lucide-react";
import { quoteDisclaimer, quoteDocuments, sampleQuote } from "@/content/quote";
import { cn } from "@/lib/utils";

/** The quote number and expiry at the top of every screen from the price onwards. */
export function QuoteNumber({ className }: { className?: string }) {
  return (
    <div className={cn("mt-6", className)}>
      <p className="font-bold">Your quote number: {sampleQuote.number}</p>
      <p className="text-xs font-bold text-quote-muted">Valid until {sampleQuote.validUntil}</p>
    </div>
  );
}

/** "Here is what you get": chosen add-ons, the policy documents and the disclaimer. */
export function QuoteInclusions({ tierName, addOns }: { tierName: string; addOns: string[] }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-bold">Here is what you get with your {tierName}</h2>
      <ul className="mt-3 space-y-3 pl-3 text-sm">
        {addOns.length > 0 && (
          <li className="flex gap-4">
            <CheckCircle2 className="size-5 shrink-0 text-quote-success" aria-hidden="true" />
            Optional benefits: {addOns.join(", ")}
          </li>
        )}
        {quoteDocuments.map((document) => (
          <li key={document.label} className="flex gap-4">
            <Download className="size-5 shrink-0 text-quote-success" aria-hidden="true" />
            <a href={document.href} target="_blank" rel="noopener noreferrer" className="text-quote-accent">
              {document.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4">{quoteDisclaimer}</p>
    </section>
  );
}
