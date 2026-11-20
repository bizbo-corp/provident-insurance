"use client";

import { ChevronDown, Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NavLink } from "@/components/layout/nav-link";
import { useHideOnScrollDown, usePublishHeight } from "@/components/layout/header-hooks";
import { ClaimDialog } from "@/components/sections/claim-dialog";
import { QuoteDialogButton } from "@/components/sections/quote-dialog";
import { navF } from "@/content/design-f";
import { cn } from "@/lib/utils";

type MenuItem = { label: string; description: string; href: string };

/** Header buttons share one size: the design system's pill, with a 1px edge on both so they match exactly. */
const HEADER_BUTTON = "px-6 py-2 text-base md:px-6 md:py-2.5";

/** A top-level item with a panel of links, each with a one-line description. Opens on hover or keyboard focus. */
function Dropdown({ label, items }: { label: string; items: MenuItem[] }) {
  return (
    <li className="group relative">
      <button type="button" aria-haspopup="true" className="inline-flex items-center gap-1 py-2">
        {label}
        <ChevronDown className="size-4 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" aria-hidden="true" />
      </button>
      {/* pt-3 bridges the gap so the panel stays open as the pointer moves down to it. */}
      <div className="invisible absolute top-full left-1/2 z-30 w-[22rem] -translate-x-1/2 pt-3 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <ul className="rounded-card bg-white p-3 shadow-lg">
          {items.map((item) => (
            <li key={item.label}>
              <a href={item.href} className="block rounded-xl px-4 py-3 no-underline hover:bg-light-grey hover:opacity-100">
                <span className="block font-bold text-primary-dark">{item.label}</span>
                <span className="mt-0.5 block text-sm text-dark-grey">{item.description}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { utility } = navF;
  const section = (title: string, items: MenuItem[]) => (
    <div className="border-t border-lighter-grey py-4">
      <p className="text-sm font-bold tracking-widest text-dark-grey/60 uppercase">{title}</p>
      <ul className="mt-2">
        {items.map((item) => (
          <li key={item.label}>
            <a href={item.href} className="block py-2 no-underline" onClick={onClose}>
              <span className="block font-bold">{item.label}</span>
              <span className="block text-sm text-dark-grey/80">{item.description}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div
      className={cn(
        "fixed inset-0 z-50 overflow-y-auto bg-white p-6 text-dark-grey transition-transform duration-300 xl:hidden",
        open ? "translate-x-0" : "translate-x-full",
      )}
      aria-hidden={!open}
      inert={!open}
    >
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold">{navF.menuLabel}</span>
        <button type="button" aria-label="Close menu" onClick={onClose} className="rounded-full p-2 hover:bg-light-grey">
          <X className="size-6" aria-hidden="true" />
        </button>
      </div>
      <ul className="mt-4 border-t border-lighter-grey py-2 text-lg font-bold">
        <li>
          <NavLink link={navF.car} className="block py-2 no-underline" onClick={onClose} />
        </li>
        <li>
          <NavLink link={navF.claims} className="block py-2 no-underline" onClick={onClose} />
        </li>
      </ul>
      {section(navF.otherCover.label, navF.otherCover.items)}
      {section(navF.help.label, navF.help.items)}
      <div className="space-y-2 border-t border-lighter-grey py-4 text-sm">
        <a href={utility.phoneHref} className="flex items-center gap-2 font-bold no-underline">
          <Phone className="size-4" aria-hidden="true" /> {utility.phone}
        </a>
        <NavLink link={utility.partners} className="block" />
        <a href={utility.dealerLogin.href} target="_blank" rel="noopener noreferrer" className="block">
          {utility.dealerLogin.label}
        </a>
      </div>
    </div>
  );
}

/**
 * Design F: navigation proposal. A slim utility strip for dealers, phone and
 * claims; a main bar with Car insurance, Other cover, Claims and Help; and a
 * red "Get a quote" as the anchor. On phones, Get a quote and Make a claim stay
 * pinned in the bar, with everything else in the menu.
 */
export function SiteHeaderF() {
  const visible = useHideOnScrollDown();
  const ref = usePublishHeight<HTMLDivElement>();
  const [menuOpen, setMenuOpen] = useState(false);
  const { utility } = navF;

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <>
      <div
        ref={ref}
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[transform,box-shadow] duration-450 ease-bar",
          visible ? "translate-y-0 shadow-bar-down" : "-translate-y-full",
        )}
      >
        <div className="hidden bg-dark-grey text-sm text-white md:block">
          <div className="flex items-center justify-end gap-6 px-8 py-2">
            <NavLink link={utility.partners} className="no-underline hover:underline" />
            <a href={utility.dealerLogin.href} target="_blank" rel="noopener noreferrer" className="no-underline hover:underline">
              {utility.dealerLogin.label}
            </a>
            <a href={utility.phoneHref} className="inline-flex items-center gap-1.5 font-bold no-underline hover:underline">
              <Phone className="size-3.5" aria-hidden="true" />
              {utility.phone}
            </a>
          </div>
        </div>

        <nav className="flex items-center gap-4 bg-light-grey px-4 py-3 text-dark-grey md:px-8">
          <Link href="/" className="block h-12 flex-none md:h-16">
            <Image
              src="/images/header-logo.svg"
              alt="Provident Insurance"
              width={375}
              height={143}
              priority
              className="block h-full w-auto"
            />
          </Link>

          <ul className="ml-auto hidden items-center gap-8 xl:flex">
            <li>
              <NavLink link={navF.car} className="py-2 no-underline hover:underline" />
            </li>
            <Dropdown label={navF.otherCover.label} items={navF.otherCover.items} />
            <li>
              <NavLink link={navF.claims} className="py-2 no-underline hover:underline" />
            </li>
            <Dropdown label={navF.help.label} items={navF.help.items} />
          </ul>

          <div className="ml-auto flex items-center gap-2 xl:ml-6">
            <ClaimDialog trigger="outline" className={cn("hidden sm:inline-block", HEADER_BUTTON)} />
            <QuoteDialogButton className={cn("hidden border border-transparent sm:inline-block", HEADER_BUTTON)} />
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="rounded-full p-2 hover:bg-black/5 xl:hidden"
            >
              <Menu className="size-7" aria-hidden="true" />
            </button>
          </div>
        </nav>
        {/* Phones: the two main actions stay pinned under the logo bar. */}
        <div className="grid grid-cols-2 gap-2 bg-light-grey px-4 pb-3 sm:hidden">
          <QuoteDialogButton className="w-full px-4 py-2 text-center" />
          <ClaimDialog trigger="outline" className="w-full text-center" />
        </div>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
