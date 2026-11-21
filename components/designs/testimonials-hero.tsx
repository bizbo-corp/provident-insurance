"use client";

import { Hero } from "@/components/sections/hero";
import { useTestimonialOptions } from "@/components/variants/variant-provider";
import type { GoogleRating, GoogleReview, Hero as HeroData } from "@/content/types";

/**
 * The Testimonials version's hero: the live hero with the review card set by the switch's
 * Size and Quote box options. Large sits under the red panel; small is pinned to the foot
 * of the hero, so the panel floats above the skyline to leave it room.
 */
export function TestimonialsHero({
  hero,
  reviews,
  rating,
}: {
  hero: HeroData;
  reviews: GoogleReview[];
  rating: GoogleRating;
}) {
  const { size, quotes } = useTestimonialOptions();
  const large = size === "large";
  return (
    <Hero
      hero={hero}
      reviews={reviews}
      rating={rating}
      reviewCard={large ? (quotes ? "carousel" : "panelRating") : quotes ? "fade" : "rating"}
      panelPosition={large ? "centre" : "skyline"}
    />
  );
}
