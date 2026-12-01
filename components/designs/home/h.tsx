import { FaqSection } from "@/components/sections/faq-section";
import { GoogleReviews } from "@/components/sections/google-reviews";
import { HelpStrip } from "@/components/sections/help-strip";
import { Hero } from "@/components/sections/hero";
import { IconCardGrid } from "@/components/sections/icon-card-grid";
import { ProductCards } from "@/components/sections/product-cards";
import { PromoBanner } from "@/components/sections/promo-banner";
import { QuoteDialogButton } from "@/components/sections/quote-dialog";
import type { DesignProps } from "@/components/designs/types";
import { designCHeroCta } from "@/content/design-c";
import { homeHeroCopy, homeHeroCta } from "@/content/design-h";
import { homeFaqs } from "@/content/faqs";
import { googleRating } from "@/content/google-reviews";
import { homeHero, homeProducts } from "@/content/home";
import { homePromo, whyChooseUs, whyChooseUsIntro } from "@/content/shared";

/** Design H. As D, but "Get a quote" opens a quote modal with the rego finder and other insurance, with the new navigation and footer. */
export function HomeDesignH({ reviews }: DesignProps) {
  return (
    <>
      <Hero
        hero={{ ...homeHero, ...homeHeroCopy, ctaLabel: designCHeroCta }}
        reviews={reviews}
        rating={googleRating}
        reviewsFrom="home"
        cta={<QuoteDialogButton variant="white" className="sm:mr-2" label={homeHeroCta} />}
        reviewsQuoteAction={<QuoteDialogButton className="w-full text-center" />}
        panelPosition="skyline"
      />
      <PromoBanner promo={homePromo} />
      <ProductCards title="How we can help." products={homeProducts} />
      <IconCardGrid title="Why choose us" intro={whyChooseUsIntro} cards={whyChooseUs} />
      {reviews.length > 0 && <GoogleReviews reviews={reviews} rating={googleRating} />}
      <HelpStrip />
      <FaqSection faqs={homeFaqs} />
    </>
  );
}
