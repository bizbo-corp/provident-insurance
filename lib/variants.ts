/**
 * Before/after switches. "Before" is the live baseline. With no choice made,
 * the site shows "after" (every change), so the newest version is the default. Each change has its own id, so it can be shown alone or with others.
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
 * Named designs beyond before and after. Each one starts from "after" (every
 * feature on) and swaps in its own layout on the pages it lists. To add one,
 * add an entry here, then copy `components/designs/<page>/c.tsx` to `<id>.tsx` and register
 * it in that page's `designs` map. Ids are lowercase and can't be "before" or "after".
 */
export const DESIGNS = [
  { id: "c", label: "C", pages: ["home", "car"] },
  { id: "d", label: "D", pages: ["home", "car"] },
  { id: "e", label: "E", pages: ["home", "car"] },
  // F is E's pages with a new header, so it picks up every change made to E.
  { id: "f", label: "F", pages: ["home", "car"] },
  // G is F with a flat number plate: plain white, no border or shadow.
  { id: "g", label: "G", pages: ["home", "car"] },
  // H is G with a black NZ number plate, so the white "Get my quote" stands out more.
  { id: "h", label: "H", pages: ["home", "car"] },
] as const satisfies readonly { id: string; label: string; pages: readonly DesignPage[] }[];

export type DesignId = (typeof DESIGNS)[number]["id"];

export type VariantState = {
  /** A named design, or null for plain before/after. */
  design: DesignId | null;
  enabled: FeatureId[];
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

/**
 * Accepts "before", "after", a design id such as "c", a comma-separated list
 * of feature ids, or a design with features such as "c:social-proof,benefits-table".
 */
export function parseVariant(value?: string | null): VariantState {
  if (!value) return { design: null, enabled: ALL_FEATURES };
  const [head, rest] = value.split(":");
  if (isDesign(head)) {
    return { design: head, enabled: rest === undefined ? ALL_FEATURES : parseFeatures(rest) };
  }
  return { design: null, enabled: parseFeatures(value) };
}

function serialiseFeatures(enabled: FeatureId[]) {
  if (enabled.length === 0) return "before";
  if (enabled.length === ALL_FEATURES.length) return "after";
  return enabled.join(",");
}

export function serialiseVariant({ design, enabled }: VariantState) {
  const features = serialiseFeatures(enabled);
  if (!design) return features;
  return features === "after" ? design : `${design}:${features}`;
}
