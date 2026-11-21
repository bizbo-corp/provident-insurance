/**
 * Individual changes, picked one by one under "Pick". "Before" is the live
 * baseline with none of them; "After" (design H) has all of them plus the
 * page designs below. Each change has its own id, so it can be shown alone or with others.
 */
export const FEATURES = [
  { id: "neutral-panels", label: "01 Neutral info panels" },
  { id: "social-proof", label: "02 Social proof in the hero" },
  { id: "button-hierarchy", label: "03 Button hierarchy" },
  { id: "progress-steps", label: "04 Labelled progress steps" },
  { id: "benefits-table", label: "Benefits table categories" },
  { id: "google-reviews", label: "Google reviews section" },
] as const;

export type FeatureId = (typeof FEATURES)[number]["id"];

export const ALL_FEATURES: FeatureId[] = FEATURES.map((feature) => feature.id);

/** Pages that can show a named design. Keys are used in `DESIGNS[].pages` and `<PageDesigns page>`. */
export const DESIGN_PAGES = {
  home: "/",
  car: "/products/car-insurance",
} as const;

export type DesignPage = keyof typeof DESIGN_PAGES;

/**
 * Named versions on top of the live site, in the order the switch shows them:
 * - "testimonials": the live page plus the new reviews (hero card and Google reviews section).
 * - "nav": the live page plus the new header, footer and mobile menu, and the hero review card.
 * - "h", shown as "After": the full solution, every change together. It's the default.
 * Each lists the pages that have their own layout for it; register that layout in the
 * page's `designs` map. Ids are lowercase and can't be "before" or "after".
 */
export const DESIGNS = [
  { id: "testimonials", label: "Testimonials", pages: ["home", "car"] },
  { id: "nav", label: "Navigation", pages: ["home", "car"] },
  { id: "h", label: "After", pages: ["home", "car"] },
] as const satisfies readonly { id: string; label: string; pages: readonly DesignPage[] }[];

export type DesignId = (typeof DESIGNS)[number]["id"];

/** The changes each version switches on: Testimonials the review ones, Navigation only the hero card, After all. */
export function featuresFor(design: DesignId | null): FeatureId[] {
  if (design === "testimonials") return ["social-proof", "google-reviews"];
  if (design === "nav") return ["social-proof"];
  return ALL_FEATURES;
}

/**
 * The hero review card in every version but Before, set from its own control on the switch.
 * Both sizes are pinned to the foot of the hero: "large" is the white scrolling review card,
 * "small" the compact dark quote box. With `quotes` off, both show the Google rating alone.
 */
export type TestimonialOptions = { size: "large" | "small"; quotes: boolean };

/** Until someone picks, each page has its own: the car page is busy, so it shows the rating alone. */
export function defaultTestimonials(page: DesignPage | null): TestimonialOptions {
  return { size: "small", quotes: page !== "car" };
}

export function pageForPath(pathname: string): DesignPage | null {
  return (Object.keys(DESIGN_PAGES) as DesignPage[]).find((page) => DESIGN_PAGES[page] === pathname) ?? null;
}

export type VariantState = {
  /** A named version, or null for Before or a hand-picked mix. */
  design: DesignId | null;
  enabled: FeatureId[];
  /** The hero review card's options, or null for each page's default. */
  testimonials: TestimonialOptions | null;
};

/** With nothing chosen, the site shows After, so the newest version is the default. */
export const DEFAULT_VARIANT: VariantState = {
  design: "h",
  enabled: ALL_FEATURES,
  testimonials: null,
};

export function designsForPath(pathname: string) {
  return DESIGNS.filter((design) =>
    design.pages.some((page) => DESIGN_PAGES[page] === pathname),
  );
}

/** Renamed when the default changed to "after", so older saved choices are ignored. */
export const VARIANT_COOKIE = "provident-variant-v2";
export const VARIANT_HEADER = "x-provident-variant";

function isDesign(value: string): value is DesignId {
  return DESIGNS.some((design) => design.id === value);
}

function parseFeatures(value: string): FeatureId[] {
  if (value === "before") return [];
  if (value === "after") return ALL_FEATURES;
  const requested = value.split(",");
  return ALL_FEATURES.filter((id) => requested.includes(id));
}

/** Older ids still found in shared links and saved choices, and where they land now. */
const RETIRED: Record<string, { design: DesignId; testimonials?: TestimonialOptions }> = {
  after: { design: "h" },
  c: { design: "testimonials", testimonials: { size: "small", quotes: false } },
  d: { design: "testimonials", testimonials: { size: "small", quotes: true } },
  e: { design: "h" },
  f: { design: "h" },
  g: { design: "h" },
};

/** "h.large.quotes", "nav.small.rating" and so on; null when no options are given. */
function parseTestimonials(parts: string[]): TestimonialOptions | null {
  const size = parts.includes("large") ? "large" : parts.includes("small") ? "small" : null;
  const quotes = parts.includes("rating") ? false : parts.includes("quotes") ? true : null;
  if (size === null || quotes === null) return null;
  return { size, quotes };
}

/**
 * Accepts "before", a version id such as "nav", a version with features such as
 * "h:social-proof,benefits-table", a version with hero card options such as
 * "testimonials.large.rating", or a comma-separated list of feature ids.
 */
export function parseVariant(value?: string | null): VariantState {
  if (!value) return DEFAULT_VARIANT;
  const [given, rest] = value.split(":");
  const [name, ...options] = given.split(".");
  const retired = RETIRED[name];
  const design = retired?.design ?? (isDesign(name) ? name : null);
  if (design) {
    return {
      design,
      enabled: rest === undefined ? featuresFor(design) : parseFeatures(rest),
      testimonials: retired?.testimonials ?? parseTestimonials(options),
    };
  }
  return { design: null, enabled: parseFeatures(value), testimonials: null };
}

function serialiseFeatures(enabled: FeatureId[]) {
  if (enabled.length === 0) return "before";
  return enabled.join(",");
}

export function serialiseVariant({ design, enabled, testimonials }: VariantState) {
  if (!design) return serialiseFeatures(enabled);
  const name = testimonials ? `${design}.${testimonials.size}.${testimonials.quotes ? "quotes" : "rating"}` : design;
  const standard = featuresFor(design);
  const same = enabled.length === standard.length && standard.every((id) => enabled.includes(id));
  return same ? name : `${name}:${serialiseFeatures(enabled)}`;
}
