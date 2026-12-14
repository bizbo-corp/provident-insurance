"use client";

import { useEffect, useState } from "react";
import { CLAIM_SECTIONS, claimsPage, type ClaimSection } from "@/content/claims";
import { cn } from "@/lib/utils";

/** The section most recently scrolled past the top third of the screen. */
function useActiveSection() {
  const [active, setActive] = useState<ClaimSection>("car");
  useEffect(() => {
    const ids = claimsPage.nav.map((item) => item.section);
    const update = () => {
      const line = window.innerHeight / 3;
      let current: ClaimSection = ids[0];
      for (const section of ids) {
        const node = document.getElementById(CLAIM_SECTIONS[section]);
        if (node && node.getBoundingClientRect().top <= line) current = section;
      }
      // At the foot of the page the last section counts as reached, even if it's short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = ids[ids.length - 1];
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return active;
}

/**
 * "On this page": a sticky list beside the sections on large screens, so Claims FAQs is always
 * one click away. Phones get there from the link under the intro and the Claims menu instead,
 * as a sticky bar there would sit under the header when it slides back in.
 */
export function ClaimsNav() {
  const active = useActiveSection();
  const link = (section: ClaimSection, label: string, className: string) => (
    <a
      href={`#${CLAIM_SECTIONS[section]}`}
      aria-current={active === section ? "location" : undefined}
      className={className}
    >
      {label}
    </a>
  );
  return (
    <nav aria-label={claimsPage.navLabel} className="hidden lg:block">
      <div className="sticky top-[calc(var(--nav-height,97px)+1.5rem)]">
        <p className="text-sm font-bold tracking-widest text-dark-grey/60 uppercase">{claimsPage.navLabel}</p>
        <ul className="mt-3 border-l border-lighter-grey">
          {claimsPage.nav.map(({ section, label }) => (
            <li key={section}>
              {link(
                section,
                label,
                cn(
                  "-ml-px block border-l-2 py-1.5 pl-4 no-underline hover:opacity-100",
                  active === section
                    ? "border-primary font-bold text-primary-dark"
                    : "border-transparent text-dark-grey hover:border-lighter-grey",
                ),
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
