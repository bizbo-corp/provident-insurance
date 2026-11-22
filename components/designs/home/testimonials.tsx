import type { DesignProps } from "@/components/designs/types";
import { Hero } from "@/components/sections/hero";
import { FaqSection } from "@/components/sections/faq-section";
import { GoogleReviews } from "@/components/sections/google-reviews";
import { HelpStrip } from "@/components/sections/help-strip";
import { IconCardGrid } from "@/components/sections/icon-card-grid";
import { ProductCards } from "@/components/sections/product-cards";
import { PromoBanner } from "@/components/sections/promo-banner";
import { homeHeroCta } from "@/content/design-h";
import { homeFaqs } from "@/content/faqs";
import { googleRating } from "@/content/google-reviews";
import { homeHero, homeProducts } from "@/content/home";
import { homePromo, whyChooseUs, whyChooseUsIntro } from "@/content/shared";

/** Testimonials. The live page with the new reviews: the hero card (set from the switch) and the Google reviews section. */
export function HomeTestimonials({ reviews }: DesignProps) {
  return (
    <>
      <Hero hero={{ ...homeHero, ctaLabel: homeHeroCta }} reviews={reviews} rating={googleRating} reviewsFrom="home" panelPosition="skyline" />
      <PromoBanner promo={homePromo} />
      <ProductCards title="How we can help." products={homeProducts} />
      <IconCardGrid title="Why choose us" intro={whyChooseUsIntro} cards={whyChooseUs} />
      {reviews.length > 0 && <GoogleReviews reviews={reviews} rating={googleRating} />}
      <HelpStrip />
      <FaqSection faqs={homeFaqs} />
    </>
  );
}
