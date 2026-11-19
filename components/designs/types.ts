import type { visibleTestimonials } from "@/lib/testimonial-store";

/** Data a page fetches once and hands to every design of it. */
export type DesignProps = {
  reviews: Awaited<ReturnType<typeof visibleTestimonials>>;
};
