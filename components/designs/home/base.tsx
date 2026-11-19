import { FaqSection } from "@/components/sections/faq-section";
import { GoogleReviews } from "@/components/sections/google-reviews";
import { HelpStrip } from "@/components/sections/help-strip";
import { Hero } from "@/components/sections/hero";
import { IconCardGrid } from "@/components/sections/icon-card-grid";
import { ProductCards } from "@/components/sections/product-cards";
import { PromoBanner } from "@/components/sections/promo-banner";
import { Testimonials } from "@/components/sections/testimonials";
import { Feature } from "@/components/variants/variant-provider";
import type { DesignProps } from "@/components/designs/types";
import { homeFaqs } from "@/content/faqs";
import { googleRating } from "@/content/google-reviews";
import { homeHero, homeProducts } from "@/content/home";
import { homePromo, testimonials, whyChooseUs, whyChooseUsIntro } from "@/content/shared";

/** Before and after. Never restyle this for a named design: copy it instead. */
export function HomeBase({ reviews }: DesignProps) {
  return (
    <>
      <Hero hero={homeHero} reviews={reviews} rating={googleRating} />
      <PromoBanner promo={homePromo} />
      <ProductCards title="How we can help." products={homeProducts} />
      <IconCardGrid title="Why choose us" intro={whyChooseUsIntro} cards={whyChooseUs} />
      <Feature id="google-reviews" before={<Testimonials testimonials={testimonials} />}>
        {reviews.length > 0 && <GoogleReviews reviews={reviews} rating={googleRating} />}
      </Feature>
      <HelpStrip />
      <FaqSection faqs={homeFaqs} />
    </>
  );
}
