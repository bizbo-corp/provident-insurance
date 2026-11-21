import { TestimonialsHero } from "@/components/designs/testimonials-hero";
import type { DesignProps } from "@/components/designs/types";
import { ClosedPlans } from "@/components/sections/closed-plans";
import { CoverComparison } from "@/components/sections/cover-comparison";
import { FaqSection } from "@/components/sections/faq-section";
import { GoogleReviews } from "@/components/sections/google-reviews";
import { HelpStrip } from "@/components/sections/help-strip";
import { IconCardGrid } from "@/components/sections/icon-card-grid";
import { PromoBanner, PromoStrip } from "@/components/sections/promo-banner";
import { TwoColumnBlock } from "@/components/sections/two-column-block";
import {
  carHero,
  closedPlans,
  coverLevels,
  coverLevelsIntro,
  reducePremium,
  roadside,
} from "@/content/car-insurance";
import { carInsuranceFaqs } from "@/content/faqs";
import { googleRating } from "@/content/google-reviews";
import { carPromo, promoStrip, whyChooseUs, whyChooseUsIntro } from "@/content/shared";

/** Testimonials. The live page with the new reviews: the hero card (options on the switch) and the Google reviews section. */
export function CarTestimonials({ reviews }: DesignProps) {
  return (
    <>
      <PromoStrip {...promoStrip} />
      <TestimonialsHero hero={carHero} reviews={reviews} rating={googleRating} />
      <PromoBanner promo={carPromo} />
      <IconCardGrid title={coverLevelsIntro.title} intro={coverLevelsIntro.body} cards={coverLevels} />
      <CoverComparison />
      <IconCardGrid title={reducePremium.title} cards={reducePremium.cards} />
      <TwoColumnBlock {...roadside} />
      <IconCardGrid title="Why choose us" intro={whyChooseUsIntro} cards={whyChooseUs.slice(0, 3)} />
      {reviews.length > 0 && <GoogleReviews reviews={reviews} rating={googleRating} />}
      <FaqSection faqs={carInsuranceFaqs} />
      <ClosedPlans {...closedPlans} />
      <HelpStrip />
    </>
  );
}
