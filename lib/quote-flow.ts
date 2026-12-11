/**
 * The quote steps, in live order. Names and "next" labels come from the live
 * app, and `progress` is how full the live (before) bar is on that step.
 */
/**
 * The "after" progress: four top-level stages, Car, Driver, Price & Cover and Checkout, shown from
 * the first screen so the count never changes. Checkout holds the live app's last three screens
 * (contact details, disclosure and payment), so the bar no longer reads as finished at the price.
 * `questions` drives how each stage fills. `weight` sets its width on desktop: the questions people
 * actually answer there. Price & Cover's choices start filled in (only the level is a real decision),
 * so it stays short, with a little room past its label. Checkout fills a third per part.
 */
export const QUOTE_GROUPS = [
  { label: "Car", questions: 8, weight: 8 },
  { label: "Driver", questions: 7, weight: 7 },
  // The non-breaking space keeps "& Cover" together, so on phones the label stays on one line.
  { label: "Price &\u00a0Cover", questions: 4, weight: 2 },
  { label: "Checkout", questions: 3, weight: 6 },
] as const;

/** The stage made of parts, each its own screen, with its own small progress line. */
export const CHECKOUT_GROUP = 3;

/**
 * `group` is the stage (an index into QUOTE_GROUPS), `offset` the questions in that
 * stage on earlier screens, and `questions` how many this screen asks.
 * The cover choices start filled in, so that stage is complete on arrival.
 * In Checkout, `part` names the screen in the sub-progress line.
 */
export const QUOTE_STEPS = [
  { slug: "car", title: "Your Car", part: "", icon: "car", group: 0, offset: 0, questions: 8, progress: 15, nextLabel: "Next: Insured Type" },
  { slug: "insured-type", title: "Insured Type", part: "", icon: "person", group: 1, offset: 0, questions: 1, progress: 29, nextLabel: "Next: Driver Details" },
  { slug: "details", title: "The Driver", part: "", icon: "person", group: 1, offset: 1, questions: 6, progress: 43, nextLabel: "Next: The Price" },
  { slug: "cover", title: "Quote", part: "", icon: "cart", group: 2, offset: 0, questions: 4, progress: 58, nextLabel: "" },
  // Live fills the bar to 100% at payment, even though three screens remain after the price.
  { slug: "contact", title: "Contact Details", part: "Your details", icon: "person", group: 3, offset: 0, questions: 4, progress: 72, nextLabel: "Next: Driver History" },
  { slug: "disclosure", title: "Driver History", part: "Disclosure", icon: "history", group: 3, offset: 1, questions: 4, progress: 86, nextLabel: "Next: Checkout" },
  { slug: "payment", title: "Checkout", part: "Payment", icon: "bag", group: 3, offset: 2, questions: 2, progress: 100, nextLabel: "Continue to payment" },
] as const;

export type QuoteStep = (typeof QUOTE_STEPS)[number];
export type QuoteStepSlug = QuoteStep["slug"];

export function quoteStepHref(slug: QuoteStepSlug) {
  return `/quote/${slug}` as const;
}

function stepIndex(slug: QuoteStepSlug) {
  return QUOTE_STEPS.findIndex((step) => step.slug === slug);
}

export function quoteStep(slug: QuoteStepSlug): QuoteStep {
  return QUOTE_STEPS[stepIndex(slug)];
}

export function quoteStepFromPathname(pathname: string): QuoteStep {
  const slug = pathname.split("/").filter(Boolean)[1];
  return QUOTE_STEPS.find((step) => step.slug === slug) ?? QUOTE_STEPS[0];
}

export function nextQuoteStep(slug: QuoteStepSlug): QuoteStep {
  return QUOTE_STEPS[stepIndex(slug) + 1];
}

export function previousQuoteStep(slug: QuoteStepSlug): QuoteStep {
  return QUOTE_STEPS[stepIndex(slug) - 1];
}

/** The screens that make up a stage, in order. */
export function quoteGroupSteps(group: number) {
  return QUOTE_STEPS.filter((step) => step.group === group);
}
