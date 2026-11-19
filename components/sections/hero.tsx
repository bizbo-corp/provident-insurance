"use client";

import Image from "next/image";
import Link from "next/link";
import { HeroRatingCard, HeroReviewCard } from "@/components/sections/hero-review-card";
import { HeroReviewsPanel } from "@/components/sections/hero-reviews-panel";
import { Button } from "@/components/ui/button";
import { Feature, useFeature } from "@/components/variants/variant-provider";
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
  reviewsAlign = "left",
}: {
  hero: HeroData;
  /** The page's Google reviews for the "after" review card under the hero. */
  reviews?: GoogleReview[];
  rating?: GoogleRating;
  /**
   * What the "after" card under the hero shows: scrolling reviews with the rating,
   * the rating alone, or (design D) fading quotes on a dark card over the rating.
   */
  reviewCard?: "carousel" | "rating" | "fade";
  /** A second button beside the CTA, such as design C's "Make a claim". */
  secondaryAction?: React.ReactNode;
  /**
   * Desktop only. "centre" centres the red panel on the image. "skyline" floats the
   * panel's bottom edge SKYLINE_GAP above the image's skyline (`hero.skyline`, a percentage from
   * the top), so it reads above centre on every width. Phones stack as usual.
   */
  panelPosition?: "centre" | "skyline";
  /** Replaces the default quote button, such as design E's quote modal or rego finder. */
  cta?: React.ReactNode;
  /** Replaces the "Get a quote" link in design D's reviews modal. */
  reviewsQuoteAction?: React.ReactNode;
  /** Desktop only: which side the pinned review cards sit, so a tall panel never runs into them. */
  reviewsAlign?: "left" | "right";
}) {
  const socialProof = useFeature("social-proof");
  return (
    <div className="relative">
      <Image
        src={hero.image}
        alt=""
        width={1440}
        height={680}
        priority
        // The review card makes the overlay taller, so give the image room for it.
        className={cn("w-full", socialProof && "object-cover lg:min-h-[760px]")}
      />
      <div
        className={cn(
          "relative w-full lg:absolute lg:inset-0 lg:z-20 lg:flex",
          panelPosition === "skyline" ? "lg:bottom-auto lg:h-[calc(var(--hero-skyline)-var(--hero-skyline-gap))] lg:min-h-fit lg:items-end" : "lg:items-center",
        )}
        style={panelPosition === "skyline" ? ({ "--hero-skyline": `${hero.skyline ?? DEFAULT_SKYLINE}%`, "--hero-skyline-gap": `${SKYLINE_GAP}%` } as React.CSSProperties) : undefined}
      >
        <div className={cn("mx-0 lg:container lg:mx-auto lg:p-8", panelPosition === "skyline" && "lg:pb-0")}>
          <div className={cn("mb-4 w-auto rounded-br-hero bg-primary p-8 lg:max-w-xl", socialProof && reviewCard === "carousel" && "lg:mb-8", panelPosition === "skyline" && "lg:mb-0")}>
            <h1 className="text-2xl font-bold text-white md:text-5xl">{hero.title}</h1>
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
      {reviewCard !== "carousel" && (
        <Feature id="social-proof">
          <div className="lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:z-20">
            <div className={cn("lg:container lg:mx-auto lg:px-8 lg:pb-12 lg:*:pointer-events-auto", reviewsAlign === "right" && "lg:flex lg:justify-end")}>
              {reviewCard === "fade" ? (
                <HeroReviewsPanel reviews={reviews ?? []} rating={rating ?? googleRating} quoteAction={reviewsQuoteAction} />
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
