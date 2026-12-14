"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useDesign } from "@/components/variants/variant-provider";
import { CLAIMS_PATH } from "@/content/claims";
import { designsForPath, isAfter } from "@/lib/variants";

const SCROLL_DELTA = 6;

export function useHideOnScrollDown() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y <= 0) setVisible(true);
      else if (y > last + SCROLL_DELTA) setVisible(false);
      else if (y < last - SCROLL_DELTA) setVisible(true);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return visible;
}

/** The header is fixed, so publish its height for the page to offset against. */
export function usePublishHeight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const publish = () =>
      document.documentElement.style.setProperty("--nav-height", `${node.offsetHeight}px`);
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return ref;
}


/** True when the new navigation and footer should show: Navigation or After, on a page that has them. */
export function useNavH() {
  const pathname = usePathname();
  const design = useDesign();
  if (design !== "nav" && !isAfter(design)) return false;
  // The claims pages exist only in this rebuild, so they show the new navigation in every version that has it.
  if (pathname === CLAIMS_PATH || pathname.startsWith(`${CLAIMS_PATH}/`)) return true;
  return designsForPath(pathname).some((item) => item.id === design);
}
