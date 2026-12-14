"use client";

import { useCallback, useSyncExternalStore } from "react";
import { CLAIM_HASH, CLAIM_HASH_SLUGS, type ClaimType } from "@/content/claims";

/**
 * The claim modal's place, kept in the address hash so it can be linked to, refreshed, and
 * stepped back through with the browser's Back button:
 *   #claim                         first screen, Car Insurance
 *   #claim/mechanical-breakdown    first screen, that tile (also credit-insurance, gap)
 *   #claim/lodge-online            Have these ready
 *   #claim/windscreen              Glass claims
 * Opening the modal and each step add a history entry; switching tiles replaces it, so Back steps
 * through screens rather than tiles. Each entry records how many entries the modal has added
 * (`claimDepth`), so closing it can go back past all of them and leave no stray entries behind.
 */
export type ClaimStep = "choose" | "online" | "glass";
export type ClaimPlace = { open: boolean; step: ClaimStep; tab: ClaimType };

const CLOSED: ClaimPlace = { open: false, step: "choose", tab: "car" };
const CHANGE = "provident-claim-hash";

function parse(hash: string): ClaimPlace {
  const [root, slug = ""] = hash.replace(/^#/, "").split("/");
  if (root !== CLAIM_HASH) return CLOSED;
  if (slug === CLAIM_HASH_SLUGS.online) return { open: true, step: "online", tab: "car" };
  if (slug === CLAIM_HASH_SLUGS.glass) return { open: true, step: "glass", tab: "car" };
  const tab = (Object.keys(CLAIM_HASH_SLUGS.tabs) as ClaimType[]).find((id) => CLAIM_HASH_SLUGS.tabs[id] === slug);
  return tab ? { open: true, step: "choose", tab } : CLOSED;
}

function hashFor(step: ClaimStep, tab: ClaimType) {
  const slug = step === "online" ? CLAIM_HASH_SLUGS.online : step === "glass" ? CLAIM_HASH_SLUGS.glass : CLAIM_HASH_SLUGS.tabs[tab];
  return `#${CLAIM_HASH}${slug ? `/${slug}` : ""}`;
}

function depth(): number {
  return (window.history.state as { claimDepth?: number } | null)?.claimDepth ?? 0;
}

const urlWithout = () => window.location.pathname + window.location.search;
const notify = () => window.dispatchEvent(new Event(CHANGE));

function push(hash: string) {
  window.history.pushState({ claimDepth: depth() + 1 }, "", urlWithout() + hash);
  notify();
}

function replace(hash: string) {
  window.history.replaceState(window.history.state, "", urlWithout() + hash);
  notify();
}

/** Opens the modal on its first screen; for a trigger outside the modal, such as the phone menu's button. */
export function openClaim() {
  push(hashFor("choose", "car"));
}

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener("hashchange", onChange);
  window.addEventListener(CHANGE, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener(CHANGE, onChange);
  };
}

/** Set while closing goes back through history; if that lands on a linked-to modal screen, drop its hash too. */
let clearOnArrival = false;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    if (!clearOnArrival) return;
    clearOnArrival = false;
    if (parse(window.location.hash).open) replace("");
  });
}

export function useClaimHash() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => "");
  const place = parse(hash);

  const close = useCallback(() => {
    const added = depth();
    // Back past the entries the modal added; a modal opened from a link just drops its hash.
    if (added > 0) {
      clearOnArrival = true;
      window.history.go(-added);
    } else replace("");
  }, []);

  const back = useCallback(() => {
    // From a step to the first screen: Back if the step was added here, otherwise swap it in place.
    if (depth() > 1) window.history.back();
    else replace(hashFor("choose", "car"));
  }, []);

  return {
    ...place,
    openModal: openClaim,
    close,
    back,
    setTab: (tab: ClaimType) => replace(hashFor("choose", tab)),
    setStep: (step: ClaimStep) => push(hashFor(step, place.tab)),
  };
}
