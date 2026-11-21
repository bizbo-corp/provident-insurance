"use client";

import { Hero } from "@/components/sections/hero";
import { useTestimonialOptions } from "@/components/variants/variant-provider";
import type { GoogleRating, GoogleReview, Hero as HeroData } from "@/content/types";

/**
 * The Testimonials version's hero: the live hero with the review card set by the switch, pinned to
 * the foot of the hero image, so the panel floats above the skyline to leave it room.
 * Size Large is the scrolling review card; Small is the compact dark quote box over the rating.
 * With the quote box off, both show the Google rating alone, which opens the reviews modal.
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
  return (
    <Hero
      hero={hero}
      reviews={reviews}
      rating={rating}
      reviewCard={quotes && size === "large" ? "carouselFoot" : "fade"}
      reviewsVariant={quotes ? "quotes" : "rating"}
      panelPosition="skyline"
    />
  );
}
