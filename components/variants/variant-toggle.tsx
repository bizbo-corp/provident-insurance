"use client";

import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSyncExternalStore } from "react";
import { useVariants } from "@/components/variants/variant-provider";
import {
  DESIGNS,
  defaultTestimonials,
  designsForPath,
  featuresFor,
  isAfter,
  type DesignId,
  pageForPath,
  type TestimonialOptions,
} from "@/lib/variants";
import { cn } from "@/lib/utils";

/** Each control can fold away to its label, remembered on this device. */
const COLLAPSE_EVENT = "provident-switch-collapse";
const subscribeCollapsed = (onChange: () => void) => {
  window.addEventListener(COLLAPSE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(COLLAPSE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};
function useCollapsed(key: string) {
  const collapsed = useSyncExternalStore(
    subscribeCollapsed,
    () => window.localStorage.getItem(key) === "1",
    () => false,
  );
  const toggle = () => {
    window.localStorage.setItem(key, collapsed ? "0" : "1");
    window.dispatchEvent(new Event(COLLAPSE_EVENT));
  };
  return [collapsed, toggle] as const;
}
const SEGMENT = "rounded-full px-3 py-1 hover:opacity-100";
const OPTION = "rounded-full px-2.5 py-0.5 hover:opacity-100";

/** Each version keeps its own colour, so a glance at the switch says which one is on. */
const ACTIVE: Record<DesignId | "before", string> = {
  before: "bg-[#e09a85] text-[#1d1d1f]",
  testimonials: "bg-[#8fb8de] text-[#1d1d1f]",
  nav: "bg-[#c9a8e0] text-[#1d1d1f]",
  h: "bg-[#98af3a] text-[#293021]",
  claims: "bg-[#e0c46c] text-[#1d1d1f]",
};

/** Review tool only, not part of the site. Sized in px so it ignores the site's rem scale. */
export function VariantToggle() {
  const { design, enabled, testimonials, setVariant } = useVariants();
  const [reviewsCollapsed, toggleReviews] = useCollapsed("provident-reviews-collapsed");
  const [versionsCollapsed, toggleVersions] = useCollapsed("provident-versions-collapsed");
  const pathname = usePathname();

  // The client review page links to before and after itself.
  if (pathname.startsWith("/review") || pathname.startsWith("/unlock")) return null;

  // Testimonials and Navigation only show on the pages that have them. After and Claims page are
  // everywhere: off the home and car pages they're every change switched on.
  const onPage = designsForPath(pathname);
  const versions = DESIGNS.filter((item) => isAfter(item.id) || onPage.some((page) => page.id === item.id));

  const standard = (id: DesignId) => {
    const features = featuresFor(id);
    return enabled.length === features.length && features.every((feature) => enabled.includes(feature));
  };
  const isBefore = !design && enabled.length === 0;
  const activeVersion = design && versions.some((item) => item.id === design) && standard(design) ? design : null;
  // The review card control sits apart from the versions and works with any of them but Before,
  // on the pages whose hero has the card.
  const page = pageForPath(pathname);
  const showOptions = page !== null && design !== null;
  const options = (page && testimonials[page]) || defaultTestimonials(page);

  const setTestimonials = (next: Partial<TestimonialOptions>) =>
    page && setVariant({ design, enabled, testimonials: { ...testimonials, [page]: { ...options, ...next } } });

  return (
    <div className="fixed right-4 bottom-[88px] z-70 flex w-max flex-col items-end gap-2 text-[13px] leading-[18px] text-white">
      {showOptions && (
        <div
          role="group"
          aria-label="Hero review card"
          className={cn(
            "flex items-center gap-3 rounded-2xl bg-[#1d1d1f] p-1.5 shadow-lg",
            reviewsCollapsed && "gap-0",
          )}
        >
          <CollapseButton
            label="Reviews"
            what="review card options"
            collapsed={reviewsCollapsed}
            onClick={toggleReviews}
          />
          {!reviewsCollapsed && (
            <>
              <OptionGroup
                label="Size"
                value={options.size}
                options={[
                  { value: "large", label: "Large" },
                  { value: "small", label: "Small" },
                ]}
                onChange={(size) => setTestimonials({ size })}
              />
              <OptionGroup
                label="Quote box"
                value={options.quotes ? "on" : "off"}
                options={[
                  { value: "on", label: "On" },
                  { value: "off", label: "Off" },
                ]}
                onChange={(value) => setTestimonials({ quotes: value === "on" })}
              />
            </>
          )}
        </div>
      )}
      <div
        role="group"
        aria-label="Version"
        className={cn("flex items-center gap-1 rounded-2xl bg-[#1d1d1f] p-1.5 shadow-lg", versionsCollapsed && "gap-0")}
      >
        <CollapseButton label="Version" what="versions" collapsed={versionsCollapsed} onClick={toggleVersions} />
        {!versionsCollapsed && (
          <>
            <button
              type="button"
              aria-pressed={isBefore}
              className={cn(SEGMENT, isBefore && cn("font-semibold", ACTIVE.before))}
              onClick={() => setVariant({ design: null, enabled: [], testimonials })}
            >
              Before
            </button>
            {versions.map((item) => {
              const active = activeVersion === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  className={cn(SEGMENT, active && cn("font-semibold", ACTIVE[item.id]))}
                  onClick={() => setVariant({ design: item.id, enabled: featuresFor(item.id), testimonials })}
                >
                  {item.label}
                </button>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}

/** The label that folds a control away, or opens it again. */
function CollapseButton({
  label,
  what,
  collapsed,
  onClick,
}: {
  label: string;
  what: string;
  collapsed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-expanded={!collapsed}
      aria-label={collapsed ? `Show ${what}` : `Hide ${what}`}
      onClick={onClick}
      className="inline-flex items-center gap-1 rounded-full py-1 pr-2 pl-2.5 font-semibold hover:bg-white/10 hover:opacity-100"
    >
      {label}
      {collapsed ? (
        <ChevronLeft className="size-3.5 text-white/60" aria-hidden="true" />
      ) : (
        <ChevronRight className="size-3.5 text-white/60" aria-hidden="true" />
      )}
    </button>
  );
}

/** A labelled pair of small segments, such as Size: Large / Small. */
function OptionGroup<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-1.5">
      <span className="text-white/60">{label}</span>
      <div className="flex gap-0.5 rounded-full bg-black/40 p-0.5">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            className={cn(OPTION, value === option.value && cn("font-semibold", ACTIVE.testimonials))}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
