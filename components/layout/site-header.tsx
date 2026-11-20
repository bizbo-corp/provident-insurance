"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CircleMinus, CirclePlus, X } from "lucide-react";
import { useDesignOnPage, useHideOnScrollDown, useNavF, usePublishHeight } from "@/components/layout/header-hooks";
import { ClaimDialog } from "@/components/sections/claim-dialog";
import { NavLink } from "@/components/layout/nav-link";
import { SiteHeaderF } from "@/components/layout/site-header-f";
import { Button } from "@/components/ui/button";
import { DEALER_LOGIN_URL, mainNav } from "@/content/site";
import type { NavItem } from "@/content/types";
import { cn } from "@/lib/utils";

function DesktopItem({ item }: { item: NavItem }) {
  return (
    <li className="group relative ml-6 inline-block">
      <NavLink link={item} className="no-underline" />
      {item.children && (
        <ul className="absolute -left-8 z-30 hidden bg-dark-grey px-8 py-4 text-white group-hover:block">
          {item.children.map((child) => (
            <li key={child.label}>
              <NavLink link={child} className="block py-2 whitespace-nowrap no-underline" />
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

function MobileItem({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const Icon = open ? CircleMinus : CirclePlus;
  return (
    <li className="mb-4">
      <div className="flex items-center justify-center">
        <NavLink link={item} className="no-underline hover:underline" />
        {item.children && (
          <button
            type="button"
            className="ml-2"
            aria-expanded={open}
            aria-label={`${open ? "Hide" : "Show"} ${item.label} links`}
            onClick={() => setOpen(!open)}
          >
            <Icon className="size-[1.2em]" aria-hidden="true" />
          </button>
        )}
      </div>
      {item.children && open && (
        <ul className="relative border-b border-white px-8 py-4 text-white">
          {item.children.map((child) => (
            <li key={child.label}>
              <NavLink link={child} className="block py-2 no-underline hover:underline" />
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const claimInMenu = useDesignOnPage("e");
  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-50 w-full transform overflow-y-auto bg-primary p-8 text-white transition-transform md:w-1/2",
          open ? "translate-x-0" : "-translate-x-full"
        )}
        aria-hidden={!open}
        inert={!open}
      >
        <button
          type="button"
          className="absolute top-4 right-4"
          aria-label="Close menu"
          onClick={onClose}
        >
          <X className="size-6" aria-hidden="true" />
        </button>
        <ul className="mt-8 text-center text-xl md:text-lg">
          <MobileItem item={{ label: "Home", href: "/" }} />
          {mainNav.map((item) => (
            <MobileItem key={item.label} item={item} />
          ))}
          {claimInMenu && (
            <li className="mb-2">
              <ClaimDialog trigger="ghost" />
            </li>
          )}
          <li>
            <Button asChild variant="outline" className="mt-4 border-white text-base text-white">
              <a href={DEALER_LOGIN_URL} target="_blank">Dealer login</a>
            </Button>
          </li>
        </ul>
      </div>
      {open && (
        <div
          className="fixed inset-0 z-20 bg-dark-grey/75"
          aria-hidden="true"
          onClick={onClose}
        />
      )}
    </>
  );
}

export function SiteHeader() {
  // Design F swaps in its own navigation, only on the pages that have design F.
  return useNavF() ? <SiteHeaderF /> : <LiveHeader />;
}

function LiveHeader() {
  const claimInHeader = useDesignOnPage("e");
  const visible = useHideOnScrollDown();
  const [menuOpen, setMenuOpen] = useState(false);
  const ref = usePublishHeight<HTMLElement>();

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <>
      <nav
        ref={ref}
        className={cn(
          "fixed inset-x-0 top-0 z-40 flex items-center bg-light-grey px-8 py-4 text-dark-grey transition-[transform,box-shadow] duration-450 ease-bar",
          visible ? "translate-y-0 shadow-bar-down" : "-translate-y-full"
        )}
      >
        <Link href="/" className="-my-3 block h-[84px] max-w-full flex-none">
          <Image
            src="/images/header-logo.svg"
            alt="Provident Insurance"
            width={375}
            height={143}
            priority
            className="block h-full w-auto"
          />
        </Link>
        <div className="flex grow justify-end">
          <ul className="hidden xl:block">
            {mainNav.map((item) => (
              <DesktopItem key={item.label} item={item} />
            ))}
          </ul>
          <button
            type="button"
            className="flex cursor-pointer xl:hidden"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <span className="space-y-1">
              <span className="block h-1 w-8 bg-dark-grey" />
              <span className="block h-1 w-8 bg-dark-grey" />
              <span className="block h-1 w-8 bg-dark-grey" />
            </span>
          </button>
        </div>
        <div className="ml-8 hidden flex-none gap-3 md:flex xl:ml-12">
          {/* Design E: "Make a claim" moves out of the red card into the header, as a secondary action. */}
          {claimInHeader && <ClaimDialog trigger="outline" className="px-4 py-2 text-base md:px-8 md:py-3" />}
          <Button asChild variant="outline">
            <a href={DEALER_LOGIN_URL} target="_blank">Dealer login</a>
          </Button>
        </div>
      </nav>
      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
