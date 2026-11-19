import { ClosedPlans } from "@/components/sections/closed-plans";
import { CoverComparison } from "@/components/sections/cover-comparison";
import { FaqSection } from "@/components/sections/faq-section";
import { GoogleReviews } from "@/components/sections/google-reviews";
import { HelpStrip } from "@/components/sections/help-strip";
import { Hero } from "@/components/sections/hero";
import { IconCardGrid } from "@/components/sections/icon-card-grid";
import { PromoBanner, PromoStrip } from "@/components/sections/promo-banner";
import { TwoColumnBlock } from "@/components/sections/two-column-block";
import { ClaimDialog } from "@/components/sections/claim-dialog";
import type { DesignProps } from "@/components/designs/types";
import { designCHeroCta } from "@/content/design-c";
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

/** Design C. As "after", but the hero says "Get a quote", adds a "Make a claim" button, and its card shows only the Google rating. */
export function CarDesignC({ reviews }: DesignProps) {
  return (
    <>
      <PromoStrip {...promoStrip} />
      <Hero
        hero={{ ...carHero, ctaLabel: designCHeroCta }}
        reviews={reviews}
        rating={googleRating}
        reviewCard="rating"
        panelPosition="skyline"
        secondaryAction={<ClaimDialog />}
      />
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
