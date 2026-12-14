/**
 * Individual changes, which a ?v= list can mix. "Before" is the live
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
 * - "claims", shown as "Claims page": After, but Make a claim goes to the /claims pages instead of
 *   opening the claim modal, so the two can be compared. Everything else is After.
 * Each lists the pages that have their own layout for it; register that layout in the
 * page's `designs` map. Ids are lowercase and can't be "before" or "after".
 */
export const DESIGNS = [
  { id: "testimonials", label: "Testimonials", pages: ["home", "car"] },
  { id: "nav", label: "Navigation", pages: ["home", "car"] },
  { id: "h", label: "After", pages: ["home", "car"] },
  { id: "claims", label: "Claims page", pages: ["home", "car"] },
] as const satisfies readonly { id: string; label: string; pages: readonly DesignPage[] }[];

export type DesignId = (typeof DESIGNS)[number]["id"];

/** After and the versions built on it, which show After's pages, header, footer and quote modal. */
export function isAfter(design: DesignId | null) {
  return design === "h" || design === "claims";
}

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
  /** The hero review card's options, chosen separately for each page; a page not listed uses its default. */
  testimonials: Partial<Record<DesignPage, TestimonialOptions>>;
};

/** With nothing chosen, the site shows After, so the newest version is the default. */
export const DEFAULT_VARIANT: VariantState = {
  design: "h",
  enabled: ALL_FEATURES,
  testimonials: {},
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
const RETIRED: Record<string, { design: DesignId; testimonials?: VariantState["testimonials"] }> = {
  after: { design: "h" },
  c: { design: "testimonials", testimonials: { home: { size: "small", quotes: false }, car: { size: "small", quotes: false } } },
  d: { design: "testimonials", testimonials: { home: { size: "small", quotes: true }, car: { size: "small", quotes: true } } },
  e: { design: "h" },
  f: { design: "h" },
  g: { design: "h" },
};

/**
 * Each page's options as "<page>-<size>-<quotes|rating>", such as "h.home-large-quotes.car-small-rating".
 * The older page-less form, "h.large.quotes", is ignored, so each page falls back to its default.
 */
function parseTestimonials(parts: string[]): VariantState["testimonials"] {
  const result: VariantState["testimonials"] = {};
  for (const part of parts) {
    const match = /^(home|car)-(large|small)-(quotes|rating)$/.exec(part);
    if (match) result[match[1] as DesignPage] = { size: match[2] as "large" | "small", quotes: match[3] === "quotes" };
  }
  return result;
}

/**
 * Accepts "before", a version id such as "nav", a version with features such as
 * "h:social-proof,benefits-table", a version with hero card options such as
 * "testimonials.car-large-rating", or a comma-separated list of feature ids.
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
  return { design: null, enabled: parseFeatures(value), testimonials: {} };
}

/**
 * What the cookie keeps: the version and its features, but not the Reviews choices, so a reload
 * always brings each page's review card back to its default.
 */
export function cookieValue(value: string) {
  return serialiseVariant({ ...parseVariant(value), testimonials: {} });
}

function serialiseFeatures(enabled: FeatureId[]) {
  if (enabled.length === 0) return "before";
  return enabled.join(",");
}

export function serialiseVariant({ design, enabled, testimonials }: VariantState) {
  if (!design) return serialiseFeatures(enabled);
  const options = (Object.keys(DESIGN_PAGES) as DesignPage[]).flatMap((page) => {
    const chosen = testimonials[page];
    return chosen ? [`${page}-${chosen.size}-${chosen.quotes ? "quotes" : "rating"}`] : [];
  });
  const name = [design, ...options].join(".");
  const standard = featuresFor(design);
  const same = enabled.length === standard.length && standard.every((id) => enabled.includes(id));
  return same ? name : `${name}:${serialiseFeatures(enabled)}`;
}
