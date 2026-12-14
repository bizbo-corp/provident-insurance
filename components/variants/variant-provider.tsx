"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_VARIANT,
  defaultTestimonials,
  isAfter,
  serialiseVariant,
  VARIANT_COOKIE,
  type DesignId,
  type DesignPage,
  type FeatureId,
  type TestimonialOptions,
  type VariantState,
} from "@/lib/variants";

type VariantContextValue = VariantState & {
  setVariant: (state: VariantState) => void;
  /** Changes features only and keeps the current design. */
  setEnabled: (features: FeatureId[]) => void;
};

const VariantContext = createContext<VariantContextValue>({
  ...DEFAULT_VARIANT,
  setVariant: () => {},
  setEnabled: () => {},
});

export function VariantProvider({
  initial,
  children,
}: {
  initial: VariantState;
  children: React.ReactNode;
}) {
  const [state, setState] = useState(initial);

  const setVariant = useCallback((next: VariantState) => {
    setState(next);
    // Reviews choices stay in this page view only, so a reload resets them to each page's default.
    document.cookie = `${VARIANT_COOKIE}=${serialiseVariant({ ...next, testimonials: {} })}; path=/; samesite=lax`;
    // Drop any ?v= from the address bar so a refresh keeps this choice.
    const url = new URL(window.location.href);
    url.searchParams.delete("v");
    window.history.replaceState(window.history.state, "", url);
  }, []);

  const setEnabled = useCallback(
    (enabled: FeatureId[]) => setVariant({ ...state, enabled }),
    [setVariant, state],
  );

  // Lets global CSS follow the design, such as design H's white focus rings.
  useEffect(() => {
    document.documentElement.dataset.design = state.design ?? "";
  }, [state.design]);

  const value = useMemo(
    () => ({ ...state, setVariant, setEnabled }),
    [state, setVariant, setEnabled],
  );
  return <VariantContext.Provider value={value}>{children}</VariantContext.Provider>;
}

export function useVariants() {
  return useContext(VariantContext);
}

/** True when this change is switched on. Everything defaults to the live baseline. */
export function useFeature(id: FeatureId) {
  return useContext(VariantContext).enabled.includes(id);
}

/** The named version that's switched on, or null for Before or a hand-picked mix. */
export function useDesign() {
  return useContext(VariantContext).design;
}

/** The hero review card's options on this page: the switch's choice, or the page's default. */
export function useTestimonialOptions(page: DesignPage | null): TestimonialOptions {
  const chosen = useContext(VariantContext).testimonials;
  return (page && chosen[page]) || defaultTestimonials(page);
}

/** Renders `children` only in the after state, or `before` otherwise. */
export function Feature({
  id,
  before = null,
  children,
}: {
  id: FeatureId;
  before?: React.ReactNode;
  children: React.ReactNode;
}) {
  return <>{useFeature(id) ? children : before}</>;
}

/**
 * Shows a page's named design when one is switched on, or `children` (the
 * before/after page) otherwise. `page` is only there to keep the call site
 * readable and tied to `DESIGN_PAGES`.
 */
export function PageDesigns({
  designs,
  children,
}: {
  page: DesignPage;
  designs: Partial<Record<DesignId, React.ReactNode>>;
  children: React.ReactNode;
}) {
  const design = useDesign();
  // Versions built on After show After's layout unless they have their own.
  const layout = design && (designs[design] ?? (isAfter(design) ? designs.h : undefined));
  return <>{layout ?? children}</>;
}
