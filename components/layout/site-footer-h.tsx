import { Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { NavLink } from "@/components/layout/nav-link";
import { footerH } from "@/content/design-h";
import { legalLinks } from "@/content/site";
import type { NavLink as NavLinkData } from "@/content/types";

function Column({ title, links }: { title: string; links: NavLinkData[] }) {
  return (
    <div>
      <h2 className="text-xs leading-normal font-bold tracking-widest text-white/60 uppercase">{title}</h2>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.label}>
            {link.href.startsWith("http") && !link.href.includes("providentinsurance.co.nz") ? (
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="no-underline hover:underline">
                {link.label}
              </a>
            ) : (
              <NavLink link={link} className="no-underline hover:underline" />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Design H: every link from the live navigation lives here, grouped the way
 * its header groups them, so nothing is lost when the header slims down.
 */
export function SiteFooterH() {
  return (
    <footer data-site-footer className="bg-dark-grey px-8 py-12 text-sm text-white [--focus-ring:white]">
      <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <Link href="/">
            <Image
              src="/images/footer-logo.svg"
              alt="Provident Insurance"
              width={307}
              height={215}
              className="h-[96px] w-auto"
            />
          </Link>
          <a href={footerH.phoneHref} className="mt-4 inline-flex items-center gap-2 text-base font-bold no-underline hover:underline">
            <Phone className="size-4" aria-hidden="true" />
            {footerH.phone}
          </a>
        </div>
        {footerH.columns.map((column) => (
          <Column key={column.title} title={column.title} links={column.links} />
        ))}
      </div>
      <div className="mt-10 flex flex-col gap-2 border-t border-white/20 pt-6 md:flex-row md:justify-between">
        <div>&copy; 2026 Provident Insurance Limited</div>
        <div className="space-x-4">
          {legalLinks.map((link) => (
            <NavLink key={link.label} link={link} />
          ))}
        </div>
      </div>
    </footer>
  );
}
