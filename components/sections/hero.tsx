"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HeroRatingCard, HeroReviewCard } from "@/components/sections/hero-review-card";
import { HeroReviewsPanel } from "@/components/sections/hero-reviews-panel";
import { Button } from "@/components/ui/button";
import { Feature, useFeature, useTestimonialOptions } from "@/components/variants/variant-provider";
import type { DesignPage } from "@/lib/variants";
import { googleRating } from "@/content/google-reviews";
import type { GoogleRating, GoogleReview, Hero as HeroData } from "@/content/types";
import { cn } from "@/lib/utils";

/** Where the skyline sits in a hero photo, as a percentage from the top, when a photo doesn't set its own. */
const DEFAULT_SKYLINE = 55;
/** How far above the skyline the panel's bottom edge floats, as a percentage of the image height. */
const SKYLINE_GAP = 12;

export function Hero({
  hero,
  reviews,
  rating,
  reviewCard = "carousel",
  secondaryAction,
  panelPosition = "centre",
  cta,
  reviewsQuoteAction,
  reviewsVariant,
  reviewsFrom,
}: {
  hero: HeroData;
  /** The page's Google reviews for the "after" review card under the hero. */
  reviews?: GoogleReview[];
  rating?: GoogleRating;
  /**
   * What the "after" card shows. "carousel": scrolling reviews with the rating, under the red
   * panel. Pinned to the foot of the hero: the same carousel ("carouselFoot"), the rating alone
   * ("rating"), or fading quotes on a dark card over a rating that opens a reviews modal ("fade",
   * or just that rating with `reviewsVariant="rating"`).
   */
  reviewCard?: "carousel" | "carouselFoot" | "rating" | "fade";
  /** A second button beside the CTA, such as design C's "Make a claim". */
  secondaryAction?: React.ReactNode;
  /**
   * Desktop only. "centre" centres the red panel on the image. "skyline" floats the
   * panel's bottom edge SKYLINE_GAP above the image's skyline (`hero.skyline`, a percentage from
   * the top), so it reads above centre on every width. "stack" puts the panel at the top
   * and the review cards at the foot, and lets the hero grow taller when the panel needs
   * room (design H's rego finder), so the two never overlap. Phones stack as usual.
   */
  panelPosition?: "centre" | "skyline" | "stack";
  /** Replaces the default quote button, such as design H's quote modal or rego finder. */
  cta?: React.ReactNode;
  /** Replaces the "Get a quote" link in design D's reviews modal. */
  reviewsQuoteAction?: React.ReactNode;
  /** With reviewCard "fade": "rating" drops the dark quotes card and keeps the white rating. */
  reviewsVariant?: "quotes" | "rating";
  /** Lets the switch's review card control (Size, Quote box) set the card, pinned to the foot of the hero. */
  reviewsFrom?: DesignPage;
}) {
  // Review aid: clicking the headline cycles through `hero.titles`, looping back to the first.
  const [titleIndex, setTitleIndex] = useState(0);
  const titles = hero.titles?.length ? hero.titles : null;
  const title = titles ? titles[titleIndex % titles.length] : hero.title;
  const cycleTitle = titles ? () => setTitleIndex((i) => (i + 1) % titles.length) : undefined;
  const headlineClass = cn("text-2xl font-bold text-white md:text-5xl", titles && "cursor-pointer select-none");
  const socialProof = useFeature("social-proof");
  const options = useTestimonialOptions(reviewsFrom ?? null);
  if (reviewsFrom) {
    reviewCard = options.quotes && options.size === "large" ? "carouselFoot" : "fade";
    reviewsVariant = options.quotes ? "quotes" : "rating";
  }
  const stack = panelPosition === "stack";
  const underPanel = reviewCard === "carousel";
  // Review cards at the foot of the hero sit in the layout, below the panel, rather than over the image.
  // The hero fills the screen and grows taller when it needs to, so on a short window the cards can never cover the CTA.
  const flow = stack || (!underPanel && socialProof);
  return (
    <div
      className={cn("relative", flow && "lg:flex lg:min-h-[calc(100svh-var(--nav-height,97px))] lg:flex-col lg:justify-between")}
    >
      <Image
        src={hero.image}
        alt=""
        width={1440}
        height={680}
        priority
        // The review card makes the overlay taller, so give the image room for it.
        className={cn(
          "w-full",
          socialProof && "object-cover lg:min-h-[760px]",
          // Behind a hero that lays out its own height, the image just fills it.
          flow && "lg:absolute lg:inset-0 lg:size-full lg:min-h-0",
        )}
      />
      <div
        className={cn(
          "relative w-full lg:z-20 lg:flex",
          flow ? "lg:flex-1" : "lg:absolute lg:inset-0",
          panelPosition === "skyline" && !flow ? "lg:bottom-auto lg:h-[calc(var(--hero-skyline)-var(--hero-skyline-gap))] lg:min-h-fit lg:items-end" : "lg:items-center",
        )}
        style={panelPosition === "skyline" && !flow ? ({ "--hero-skyline": `${hero.skyline ?? DEFAULT_SKYLINE}%`, "--hero-skyline-gap": `${SKYLINE_GAP}%` } as React.CSSProperties) : undefined}
      >
        <div className={cn("mx-0 lg:container lg:mx-auto lg:p-8", panelPosition === "skyline" && !flow && "lg:pb-0", stack && "lg:py-6")}>
          <div className={cn("mb-4 w-auto rounded-br-hero bg-primary p-8 [--focus-ring:white] lg:max-w-xl", socialProof && underPanel && "lg:mb-8", panelPosition !== "centre" && "lg:mb-0", stack && "lg:max-w-[38rem] lg:p-10")}>
            {hero.eyebrow ? (
              <>
                <h1 className="mb-2 text-sm font-bold tracking-widest text-white/85 uppercase">{hero.eyebrow}</h1>
                <p className={headlineClass} onClick={cycleTitle}>{title}</p>
              </>
            ) : (
              <h1 className={headlineClass} onClick={cycleTitle}>{title}</h1>
            )}
            <div className="mt-4 whitespace-pre-wrap text-white">{hero.subtitle}</div>
            <div className="mt-8">
              {cta ?? (
                <Button asChild variant="white" size="wide" className="sm:mr-2">
                  <Link href={hero.ctaHref}>{hero.ctaLabel}</Link>
                </Button>
              )}
              {secondaryAction}
            </div>
          </div>
          {reviewCard === "carousel" && reviews?.length !== 0 && (
            <Feature id="social-proof">
              <HeroReviewCard reviews={reviews} rating={rating} />
            </Feature>
          )}
        </div>
      </div>
      {/* The review cards are pinned to the foot of the image on desktop, and follow the panel on phones. The full-width strip lets clicks through to the panel; only the cards catch them. */}
      {!underPanel && (
        <Feature id="social-proof">
          <div
            className={cn(
              "lg:z-20",
              flow ? "relative" : "lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0",
            )}
          >
            <div className="lg:container lg:mx-auto lg:px-8 lg:pb-16 lg:*:pointer-events-auto">
              {reviewCard === "carouselFoot" ? (
                reviews?.length !== 0 && <HeroReviewCard reviews={reviews} rating={rating} />
              ) : reviewCard === "fade" ? (
                <HeroReviewsPanel reviews={reviews ?? []} rating={rating ?? googleRating} quoteAction={reviewsQuoteAction} variant={reviewsVariant} />
              ) : (
                <HeroRatingCard rating={rating} />
              )}
            </div>
          </div>
        </Feature>
      )}
    </div>
  );
}
