import { FaqSection } from "@/components/sections/faq-section";
import { GoogleReviews } from "@/components/sections/google-reviews";
import { HelpStrip } from "@/components/sections/help-strip";
import { Hero } from "@/components/sections/hero";
import { IconCardGrid } from "@/components/sections/icon-card-grid";
import { ProductCards } from "@/components/sections/product-cards";
import { PromoBanner } from "@/components/sections/promo-banner";
import type { DesignProps } from "@/components/designs/types";
import { homeFaqs } from "@/content/faqs";
import { googleRating } from "@/content/google-reviews";
import { homeHero, homeProducts } from "@/content/home";
import { homePromo, whyChooseUs, whyChooseUsIntro } from "@/content/shared";

/** Design C. As "after", but the hero card shows only the Google rating, with no scrolling testimonials. */
export function HomeDesignC({ reviews }: DesignProps) {
  return (
    <>
      <Hero hero={homeHero} reviews={reviews} rating={googleRating} reviewCard="rating" />
      <PromoBanner promo={homePromo} />
      <ProductCards title="How we can help." products={homeProducts} />
      <IconCardGrid title="Why choose us" intro={whyChooseUsIntro} cards={whyChooseUs} />
      {reviews.length > 0 && <GoogleReviews reviews={reviews} rating={googleRating} />}
      <HelpStrip />
      <FaqSection faqs={homeFaqs} />
    </>
  );
}
