import { ClosedPlans } from "@/components/sections/closed-plans";
import { CoverComparison } from "@/components/sections/cover-comparison";
import { FaqSection } from "@/components/sections/faq-section";
import { GoogleReviews } from "@/components/sections/google-reviews";
import { HelpStrip } from "@/components/sections/help-strip";
import { Hero } from "@/components/sections/hero";
import { IconCardGrid } from "@/components/sections/icon-card-grid";
import { PromoBanner, PromoStrip } from "@/components/sections/promo-banner";
import { TwoColumnBlock } from "@/components/sections/two-column-block";
import type { DesignProps } from "@/components/designs/types";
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
import { Testimonials } from "@/components/sections/testimonials";
import { Feature } from "@/components/variants/variant-provider";
import { carPromo, promoStrip, testimonials, whyChooseUs, whyChooseUsIntro } from "@/content/shared";

/** Navigation. The live page (the new header and footer swap in around it), with the hero review card set from the switch. */
export function CarNavigation({ reviews }: DesignProps) {
  return (
    <>
      <PromoStrip {...promoStrip} />
      <Hero hero={carHero} reviews={reviews} rating={googleRating} reviewsFrom="car" panelPosition="stack" belowPromoStrip />
      <PromoBanner promo={carPromo} />
      <IconCardGrid title={coverLevelsIntro.title} intro={coverLevelsIntro.body} cards={coverLevels} />
      <CoverComparison />
      <IconCardGrid title={reducePremium.title} cards={reducePremium.cards} />
      <TwoColumnBlock {...roadside} />
      <IconCardGrid title="Why choose us" intro={whyChooseUsIntro} cards={whyChooseUs.slice(0, 3)} />
      <Feature id="google-reviews" before={<Testimonials testimonials={testimonials} />}>
        {reviews.length > 0 && <GoogleReviews reviews={reviews} rating={googleRating} />}
      </Feature>
      <FaqSection faqs={carInsuranceFaqs} />
      <ClosedPlans {...closedPlans} />
      <HelpStrip />
    </>
  );
}
