"use client";

import Image from "next/image";
import Link from "next/link";
import { HeroRatingCard, HeroReviewCard } from "@/components/sections/hero-review-card";
import { Button } from "@/components/ui/button";
import { Feature, useFeature } from "@/components/variants/variant-provider";
import type { GoogleRating, GoogleReview, Hero as HeroData } from "@/content/types";
import { cn } from "@/lib/utils";

export function Hero({
  hero,
  reviews,
  rating,
  reviewCard = "carousel",
  secondaryAction,
}: {
  hero: HeroData;
  /** The page's Google reviews for the "after" review card under the hero. */
  reviews?: GoogleReview[];
  rating?: GoogleRating;
  /** What the "after" card under the hero shows: scrolling reviews with the rating, or the rating alone. */
  reviewCard?: "carousel" | "rating";
  /** A second button beside the CTA, such as design C's "Make a claim". */
  secondaryAction?: React.ReactNode;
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
      <div className="relative w-full lg:absolute lg:inset-0 lg:z-20 lg:flex lg:items-center">
        <div className="mx-0 lg:container lg:mx-auto lg:p-8">
          <div className={cn("mb-4 w-auto rounded-br-hero bg-primary p-8 lg:max-w-xl", socialProof && reviewCard === "carousel" && "lg:mb-8")}>
            <h1 className="text-2xl font-bold text-white md:text-5xl">{hero.title}</h1>
            <div className="mt-4 whitespace-pre-wrap text-white">{hero.subtitle}</div>
            <div className="mt-8">
              <Button asChild variant="white" size="wide" className="sm:mr-2">
                <Link href={hero.ctaHref}>{hero.ctaLabel}</Link>
              </Button>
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
      {/* The rating alone is pinned to the foot of the image on desktop, and follows the panel on phones. */}
      {reviewCard === "rating" && (
        <Feature id="social-proof">
          <div className="lg:absolute lg:inset-x-0 lg:bottom-0 lg:z-20">
            <div className="lg:container lg:mx-auto lg:px-8 lg:pb-12">
              <HeroRatingCard rating={rating} />
            </div>
          </div>
        </Feature>
      )}
    </div>
  );
}
