"use client";

import Link from "next/link";
import { CHECKOUT_GROUP, QUOTE_GROUPS, quoteGroupSteps, quoteStepHref, type QuoteStep } from "@/lib/quote-flow";
import { useAnswered } from "@/lib/quote-progress";
import { cn } from "@/lib/utils";

/** How full each stage is, 0 to 1. Checkout fills a third per part, and within a part as it is answered. */
function useFills(step: QuoteStep) {
  const reported = useAnswered(step.slug);
  // Cover starts filled in, so it counts as answered on arrival.
  const answeredHere = step.slug === "cover" ? step.questions : (reported ?? 0);
  const currentFill =
    step.group === CHECKOUT_GROUP
      ? (step.offset + Math.min(1, answeredHere / step.questions)) / quoteGroupSteps(CHECKOUT_GROUP).length
      : (step.offset + answeredHere) / QUOTE_GROUPS[step.group].questions;
  return QUOTE_GROUPS.map((_, index) =>
    index < step.group ? 1 : index === step.group ? Math.min(1, currentFill) : 0
  );
}

/** Where a completed stage's segment goes back to: its first screen. */
function groupHref(group: number) {
  return quoteStepHref(quoteGroupSteps(group)[0].slug);
}

function Track({ fill }: { fill: number }) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-lighter-grey">
      <div
        className="h-full rounded-full bg-quote-ink transition-[width] duration-300 ease-out motion-reduce:transition-none"
        style={{ width: `${fill * 100}%` }}
      />
    </div>
  );
}

/**
 * The "after" progress: Car, Driver and Price & Cover, then Checkout joins once the price is chosen,
 * each filling as its questions are answered. Desktop labels every stage and sizes it
 * to the effort it takes; phones show equal segments with only the current stage's name and count.
 * A completed stage can be tapped to go back to it.
 */
export function QuoteStepper({ step, compact = false }: { step: QuoteStep; compact?: boolean }) {
  const fills = useFills(step);
  const stage = QUOTE_GROUPS[step.group];
  // Checkout only joins once someone has moved on from their price.
  const groups = QUOTE_GROUPS.filter((_, index) => index !== CHECKOUT_GROUP || step.group >= CHECKOUT_GROUP);
  const total = groups.length;
  // The compact copy is decorative (aria-hidden), so its links stay out of the tab order.
  const tabIndex = compact ? -1 : undefined;

  const segment = (index: number, children: React.ReactNode, className?: string) =>
    index < step.group ? (
      <Link
        href={groupHref(index)}
        tabIndex={tabIndex}
        aria-label={`Back to ${QUOTE_GROUPS[index].label.replace(" ", " ")}, completed`}
        className={cn("group block rounded-sm no-underline outline-offset-4", className)}
      >
        {children}
      </Link>
    ) : (
      <div className={className}>{children}</div>
    );

  return (
    <nav aria-label="Quote progress" className={compact ? undefined : "mt-3"}>
      <p className="sr-only" aria-live="polite">
        {`Step ${step.group + 1} of ${total}, ${stage.label}`}
        {step.group === CHECKOUT_GROUP &&
          `, part ${step.offset + 1} of ${quoteGroupSteps(CHECKOUT_GROUP).length}: ${step.part}`}
      </p>

      {/* Phones: the current stage's name and count above equal segments, no label under each. */}
      <div className={cn("sm:hidden", !compact && "mt-4")}>
        <div aria-hidden="true" className="flex items-baseline justify-between gap-3 text-sm">
          <span className="font-bold text-quote-ink">{stage.label}</span>
          <span className="text-quote-muted">
            Step {step.group + 1} of {total}
          </span>
        </div>
        <ol className="mt-2 flex gap-1.5">
          {groups.map((group, index) => (
            <li key={group.label} className="flex-1">
              {/* A taller hit area than the 6px bar, so a completed segment is easy to tap. */}
              {segment(index, <Track fill={fills[index]} />, "py-2 -my-2")}
            </li>
          ))}
        </ol>
      </div>

      {/* Desktop: every stage labelled, each as wide as the effort it takes, never narrower than its label. */}
      <ol className={cn("hidden gap-2 sm:flex", !compact && "mt-4")}>
        {groups.map((group, index) => {
          const current = index === step.group;
          return (
            <li
              key={group.label}
              style={{ flexGrow: group.weight, flexBasis: 0 }}
              className="min-w-max"
              aria-current={current ? "step" : undefined}
            >
              {segment(
                index,
                <>
                  <Track fill={fills[index]} />
                  <span
                    className={cn(
                      // A little room after each label, so a stage is never only as wide as its words.
                      "mt-2 block pr-5 text-sm leading-tight",
                      current ? "font-bold text-quote-ink" : "text-quote-muted",
                      index < step.group && "group-hover:underline"
                    )}
                  >
                    {group.label}
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
