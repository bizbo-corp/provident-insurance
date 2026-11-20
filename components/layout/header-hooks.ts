"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useDesign } from "@/components/variants/variant-provider";
import { designsForPath } from "@/lib/variants";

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


/** True when design F's navigation and footer should show: F, or G and H (built on F), on a page that has it. */
export function useNavF() {
  const pathname = usePathname();
  const design = useDesign();
  return (design === "f" || design === "g" || design === "h") && designsForPath(pathname).some((item) => item.id === design);
}

/** True when the given design is switched on, on a page that has it. */
export function useDesignOnPage(id: string) {
  const pathname = usePathname();
  const design = useDesign();
  return design === id && designsForPath(pathname).some((item) => item.id === id);
}
