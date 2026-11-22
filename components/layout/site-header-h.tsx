"use client";

import { ChevronDown, Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NavLink } from "@/components/layout/nav-link";
import { useHideOnScrollDown, usePublishHeight } from "@/components/layout/header-hooks";
import { ClaimDialog } from "@/components/sections/claim-dialog";
import { QuoteDialog, QuoteDialogButton } from "@/components/sections/quote-dialog";
import { Button } from "@/components/ui/button";
import { useDesign } from "@/components/variants/variant-provider";
import { navH, quoteDialog } from "@/content/design-h";
import { QUOTE_HREF } from "@/content/site";
import { cn } from "@/lib/utils";

/** After opens the quote modal from Get a quote. Navigation shows the new header on its own, so it goes straight to the quote form. */
function useQuoteModal() {
  return useDesign() === "h";
}

type MenuItem = { label: string; description: string; href: string; external?: boolean };

/** Header buttons share one size: the design system's pill, with a 1px edge on both so they match exactly. */
const HEADER_BUTTON = "px-6 py-2 text-base whitespace-nowrap md:px-6 md:py-2.5 xl:px-5 2xl:px-6";

/**
 * A top-level item with a panel of links, each with a one-line description. Opens on hover or keyboard focus.
 * With `groups`, the panel is wider, with a titled column per group, and lines up with the trigger's right edge.
 */
function Dropdown({
  label,
  items = [],
  groups,
  more,
}: {
  label: string;
  items?: MenuItem[];
  groups?: { title: string; items: MenuItem[] }[];
  /** A second, titled group under `items`, set apart by a hairline. */
  more?: { title: string; items: MenuItem[] };
}) {
  const link = (item: MenuItem) => (
    <li key={item.label}>
      <a
        href={item.href}
        {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="block rounded-xl px-4 py-3 no-underline hover:bg-light-grey hover:opacity-100"
      >
        <span className="block font-bold text-primary-dark">{item.label}</span>
        <span className="mt-0.5 block text-sm text-dark-grey">{item.description}</span>
      </a>
    </li>
  );
  return (
    <li className="group relative">
      <button type="button" aria-haspopup="true" className="inline-flex items-center gap-1 py-2">
        {label}
        <ChevronDown className="size-4 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" aria-hidden="true" />
      </button>
      {/* pt-3 bridges the gap so the panel stays open as the pointer moves down to it. */}
      {/* Left-aligned to its trigger: -ml-7 cancels the panel and item padding (12px + 16px) so the item text lines up with the label. */}
      <div
        className={cn(
          "invisible absolute top-full z-30 pt-3 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100",
          groups ? "right-0 -mr-7 w-[38rem]" : "left-0 -ml-7 w-[22rem]",
        )}
      >
        {groups ? (
          <div className="grid grid-cols-2 gap-2 rounded-card bg-white p-3 whitespace-normal shadow-lg">
            {groups.map((group) => (
              <div key={group.title}>
                <p className="px-4 pt-2 text-xs font-bold tracking-widest text-dark-grey/60 uppercase">{group.title}</p>
                <ul>{group.items.map(link)}</ul>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-card bg-white p-3 whitespace-normal shadow-lg">
            <ul>{items.map(link)}</ul>
            {more && (
              <div className="mt-2 border-t border-lighter-grey pt-2">
                <p className="px-4 pt-2 text-xs font-bold tracking-widest text-dark-grey/60 uppercase">{more.title}</p>
                <ul>{more.items.map(link)}</ul>
              </div>
            )}
          </div>
        )}
      </div>
    </li>
  );
}

/**
 * Design H: one "Claims" button in place of the Claims link and the Make a claim button. Its menu offers
 * the two things people come for: make a claim now (opens the claim modal) or read how claims work.
 */
function ClaimsMenu({ className }: { className?: string }) {
  return (
    <div className={cn("group relative", className)}>
      <button
        type="button"
        aria-haspopup="true"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border border-primary bg-transparent text-dark-grey hover:opacity-75",
          HEADER_BUTTON,
        )}
      >
        {navH.claimsMenu.label}
        <ChevronDown className="size-4 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" aria-hidden="true" />
      </button>
      {/* Right-aligned to the button, as it sits near the edge of the page. */}
      <div className="invisible absolute top-full right-0 z-30 w-[20rem] pt-3 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <ul className="rounded-card bg-white p-3 whitespace-normal shadow-lg">
          <li>
            <ClaimDialog trigger="menuItem" />
          </li>
          <li>
            <a href={navH.claimsMenu.info.href} className="block rounded-xl px-4 py-3 no-underline hover:bg-light-grey hover:opacity-100">
              <span className="block font-bold text-primary-dark">{navH.claimsMenu.info.label}</span>
              <span className="mt-0.5 block text-sm text-dark-grey">{navH.claimsMenu.info.description}</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { utility } = navH;
  const quoteModal = useQuoteModal();
  const list = (items: MenuItem[]) => (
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
  );
  const section = (title: string, items: MenuItem[], more?: { title: string; items: MenuItem[] }) => (
    <div className="border-t border-lighter-grey py-4">
      <p className="text-sm font-bold tracking-widest text-dark-grey/60 uppercase">{title}</p>
      {list(items)}
      {more && (
        <div className="mt-2 border-t border-lighter-grey pt-4">
          <p className="text-xs font-bold tracking-widest text-dark-grey/60 uppercase">{more.title}</p>
          {list(more.items)}
        </div>
      )}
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
        <span className="text-lg font-bold">{navH.menuLabel}</span>
        <button type="button" aria-label="Close menu" onClick={onClose} className="rounded-full p-2 hover:bg-light-grey">
          <X className="size-6" aria-hidden="true" />
        </button>
      </div>
      {/* Car insurance is a section, with Get a quote nested as a quiet menu item (it opens the quote modal in
          After, or goes to the quote form in Navigation, and closes the menu) above the link to the car insurance page. */}
        <div className="mt-4 border-t border-lighter-grey py-4">
          <p className="text-sm font-bold tracking-widest text-dark-grey/60 uppercase">{navH.car.label}</p>
          <ul className="mt-2 -mx-4">
            <li onClickCapture={onClose}>
              {quoteModal ? (
                <QuoteDialog>
                  <button type="button" className="block w-full rounded-xl px-4 py-2 text-left hover:bg-light-grey">
                    <span className="block font-bold">{navH.mobileQuote.label}</span>
                    <span className="block text-sm text-dark-grey/80">{navH.mobileQuote.description}</span>
                  </button>
                </QuoteDialog>
              ) : (
                <Link href={QUOTE_HREF} className="block rounded-xl px-4 py-2 no-underline hover:bg-light-grey">
                  <span className="block font-bold">{navH.mobileQuote.label}</span>
                  <span className="block text-sm text-dark-grey/80">{navH.mobileQuote.description}</span>
                </Link>
              )}
            </li>
            <li>
              <a href={navH.car.href} className="block rounded-xl px-4 py-2 no-underline hover:bg-light-grey" onClick={onClose}>
                <span className="block font-bold">{navH.mobileCarPage.label}</span>
                <span className="block text-sm text-dark-grey/80">{navH.mobileCarPage.description}</span>
              </a>
            </li>
          </ul>
        </div>
      {/* The same two choices as the header's Claims button. */}
        <div className="border-t border-lighter-grey py-4">
          <p className="text-sm font-bold tracking-widest text-dark-grey/60 uppercase">{navH.claimsMenu.label}</p>
          <ul className="mt-2 -mx-4">
            <li onClickCapture={onClose} data-menu="mobile">
              <ClaimDialog trigger="menuItem" className="py-2" />
            </li>
            <li>
              <a href={navH.claimsMenu.info.href} className="block rounded-xl px-4 py-2 no-underline" onClick={onClose}>
                <span className="block font-bold">{navH.claimsMenu.info.label}</span>
                <span className="block text-sm text-dark-grey/80">{navH.claimsMenu.info.description}</span>
              </a>
            </li>
          </ul>
        </div>
      {section(navH.help.label, navH.help.items)}
      {section(navH.about.label, navH.about.groups.flatMap((group) => group.items))}
      {section(navH.dealers.label, navH.dealers.items, { title: navH.dealers.productsTitle, items: navH.dealers.products })}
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
 * Design H navigation. A main bar with Car insurance, For dealers, Help and the phone
 * number; a Claims menu beside a red "Get a quote" as the anchor. On phones everything,
 * Get a quote and the claim options included, lives in the menu.
 */
export function SiteHeaderH() {
  const visible = useHideOnScrollDown();
  const ref = usePublishHeight<HTMLDivElement>();
  const [menuOpen, setMenuOpen] = useState(false);
  const { utility } = navH;
  const quoteModal = useQuoteModal();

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

          <ul className="ml-auto hidden items-center gap-6 whitespace-nowrap xl:flex 2xl:gap-8">
            <li>
              <NavLink link={navH.car} className="py-2 no-underline hover:underline" />
            </li>
            {/* Other cover goes (its products sit under For dealers and in the footer), Claims is the Claims button on
                the right. About holds the company and trust pages; Help sits last, next to the phone number. */}
            <Dropdown
              label={navH.dealers.label}
              items={navH.dealers.items}
              more={{ title: navH.dealers.productsTitle, items: navH.dealers.products }}
            />
            <Dropdown label={navH.about.label} groups={navH.about.groups} />
            <Dropdown label={navH.help.label} items={navH.help.items} />
            {/* The phone number joins the bar on wide screens; below that it's in the menu. No icon, and regular
                weight: Ubuntu only ships regular and bold here, so a true semibold isn't available. */}
            <li className="hidden xl:block">
              <a href={utility.phoneHref} className="inline-flex items-center py-2 font-normal whitespace-nowrap no-underline hover:underline">
                {utility.phone}
              </a>
            </li>
          </ul>

          <div className="ml-auto flex items-center gap-2 xl:ml-6">
            <ClaimsMenu className="hidden sm:block" />
            {quoteModal ? (
              <QuoteDialogButton className={cn("hidden border border-transparent sm:inline-block", HEADER_BUTTON)} />
            ) : (
              <Button asChild variant="primary" size="wide" className={cn("hidden border border-transparent sm:inline-block", HEADER_BUTTON)}>
                <Link href={QUOTE_HREF}>{quoteDialog.buttonLabel}</Link>
              </Button>
            )}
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
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
