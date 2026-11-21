"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { useVariants } from "@/components/variants/variant-provider";
import {
  DESIGNS,
  defaultTestimonials,
  designsForPath,
  FEATURES,
  featuresFor,
  type DesignId,
  type FeatureId,
  pageForPath,
  type TestimonialOptions,
} from "@/lib/variants";
import { cn } from "@/lib/utils";

const SEGMENT = "rounded-full px-3 py-1 hover:opacity-100";
const OPTION = "rounded-full px-2.5 py-0.5 hover:opacity-100";

/** Each version keeps its own colour, so a glance at the switch says which one is on. */
const ACTIVE: Record<DesignId | "before", string> = {
  before: "bg-[#e09a85] text-[#1d1d1f]",
  testimonials: "bg-[#8fb8de] text-[#1d1d1f]",
  nav: "bg-[#c9a8e0] text-[#1d1d1f]",
  h: "bg-[#98af3a] text-[#293021]",
};

/** Review tool only, not part of the site. Sized in px so it ignores the site's rem scale. */
export function VariantToggle() {
  const { design, enabled, testimonials, setEnabled, setVariant } = useVariants();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // The client review page links to before and after itself.
  if (pathname.startsWith("/review") || pathname.startsWith("/unlock")) return null;

  // Testimonials and Navigation only show on the pages that have them. After is everywhere:
  // off the home and car pages it's every change switched on.
  const onPage = designsForPath(pathname);
  const versions = DESIGNS.filter((item) => item.id === "h" || onPage.some((page) => page.id === item.id));

  const standard = (id: DesignId) => {
    const features = featuresFor(id);
    return enabled.length === features.length && features.every((feature) => enabled.includes(feature));
  };
  const isBefore = !design && enabled.length === 0;
  const activeVersion = design && versions.some((item) => item.id === design) && standard(design) ? design : null;
  const picked = !isBefore && !activeVersion;
  // The review card control sits apart from the versions and works with any of them but Before,
  // on the pages whose hero has the card.
  const page = pageForPath(pathname);
  const showOptions = page !== null && design !== null;
  const options = testimonials ?? defaultTestimonials(page);

  const toggle = (id: FeatureId) =>
    setEnabled(enabled.includes(id) ? enabled.filter((item) => item !== id) : [...enabled, id]);
  const setTestimonials = (next: Partial<TestimonialOptions>) =>
    setVariant({ design, enabled, testimonials: { ...options, ...next } });

  return (
    <div className="fixed right-4 bottom-[88px] z-70 flex w-max flex-col items-end gap-2 text-[13px] leading-[18px] text-white">
      {showOptions && (
        <div
          role="group"
          aria-label="Hero review card"
          className="flex items-center gap-3 rounded-2xl bg-[#1d1d1f] py-1.5 pr-1.5 pl-3 shadow-lg"
        >
          <span className="font-semibold">Reviews</span>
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
        </div>
      )}
      <div className="rounded-2xl bg-[#1d1d1f] p-1.5 shadow-lg">
        {open && (
          <ul className="mb-1.5 space-y-1 p-2">
            {FEATURES.map((feature) => (
              <li key={feature.id}>
                <label className="flex cursor-pointer items-center gap-2">
                  <input type="checkbox" checked={enabled.includes(feature.id)} onChange={() => toggle(feature.id)} />
                  {feature.label}
                </label>
              </li>
            ))}
          </ul>
        )}
        <div className="flex items-center gap-1">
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
          <button
            type="button"
            aria-expanded={open}
            aria-label="Choose individual changes"
            className={cn(SEGMENT, picked && "bg-white text-black")}
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Pick"}
          </button>
        </div>
      </div>
    </div>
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
