"use client";

import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { useEffect, useState } from "react";
import {
  HeroRatingContent,
  shortPosted,
} from "@/components/sections/hero-review-card";
import {
  GoogleMark,
  readingTime,
  Stars,
} from "@/components/sections/google-reviews";
import { Button } from "@/components/ui/button";
import { useDesign } from "@/components/variants/variant-provider";
import { reviewsDialog } from "@/content/design-d";
import { QUOTE_HREF } from "@/content/site";
import type { GoogleRating, GoogleReview } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Design D: a dark, blurred card that fades between short customer quotes,
 * over the white Google rating. Either card opens a modal with more reviews
 * and a link to the full list on Google.
 *
 * Two variants: "quotes" (the default) shows both cards. "rating" shows the
 * white rating card alone, for busy pages that still need the trust signal;
 * it opens the same modal.
 */
export function HeroReviewsPanel({
  reviews,
  rating,
  quoteAction,
  variant = "quotes",
}: {
  reviews: GoogleReview[];
  rating: GoogleRating;
  variant?: "quotes" | "rating";
  /** Replaces the "Get a quote" link, such as design H's quote modal. */
  quoteAction?: React.ReactNode;
}) {
  const greyCard = useDesign() === "h";
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(false);
  const step = (by: number) =>
    setSelected((index) => (index + by + reviews.length) % reviews.length);

  // Fade to the next quote once the one on show has had time to be read.
  useEffect(() => {
    if (variant === "rating" || paused || open || reviews.length < 2) return;
    const timer = setTimeout(
      () => setSelected((index) => (index + 1) % reviews.length),
      readingTime(reviews[selected].quote),
    );
    return () => clearTimeout(timer);
  }, [open, paused, reviews, selected, variant]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <div
        className="mx-4 my-4 space-y-2 lg:mx-0 lg:my-0 lg:w-[384px] lg:[--focus-ring:white]"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setPaused(false);
        }}
      >
        {variant === "quotes" && reviews.length > 0 && (
          <div className="group relative">
            <Dialog.Trigger asChild>
              <button
                type="button"
                className={cn(
                  "block w-full rounded-card px-4 py-4 text-left text-white shadow-md backdrop-blur-md hover:opacity-100 lg:px-8",
                  // H: the same logo grey as the rego plate, so the dark elements match.
                  greyCard ? "bg-dark-grey/90 hover:bg-dark-grey" : "bg-black/55 hover:bg-black/65",
                )}
              >
                {/* Every quote sits in the same grid cell, so the card keeps the height of the longest. */}
                <span className="grid" aria-live="off">
                  {reviews.map((review, index) => (
                    <span
                      key={review.url}
                      aria-hidden={index !== selected}
                      className={cn(
                        "col-start-1 row-start-1 transition-opacity duration-700 ease-in-out motion-reduce:transition-none",
                        index === selected ? "opacity-100" : "opacity-0",
                      )}
                    >
                      <span className="line-clamp-3 text-sm leading-relaxed lg:text-[15px]">
                        “{review.quote}”
                      </span>
                      <span className="mt-2 block text-xs text-white/75">
                        {review.author} · {shortPosted(review.posted)}
                      </span>
                    </span>
                  ))}
                </span>
                <span className="sr-only">({reviewsDialog.openLabel})</span>
              </button>
            </Dialog.Trigger>
            {/* Arrows sit just outside the card. On desktop they show only while hovered, or while a keyboard user is focused inside. */}
            {reviews.length > 1 && (
              <>
                <ArrowButton
                  side="left"
                  label={reviewsDialog.previousLabel}
                  onClick={() => step(-1)}
                />
                <ArrowButton
                  side="right"
                  label={reviewsDialog.nextLabel}
                  onClick={() => step(1)}
                />
              </>
            )}
          </div>
        )}
        <Dialog.Trigger asChild>
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-card bg-white px-4 py-3 text-left shadow-md hover:opacity-100 lg:px-8 lg:py-4"
          >
            <HeroRatingContent rating={rating} />
            <span className="sr-only">({reviewsDialog.openLabel})</span>
          </button>
        </Dialog.Trigger>
      </div>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-100 bg-black/40 backdrop-blur-sm" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-100 flex max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-card bg-white text-dark-grey shadow-lg">
          <div className="border-b border-lighter-grey p-6 pr-14 md:px-8">
            <Dialog.Title className="text-2xl font-bold text-primary-dark">
              {reviewsDialog.title}
            </Dialog.Title>
            <Dialog.Description asChild>
              <div className="mt-3 flex items-center gap-3">
                <span className="text-4xl leading-none font-bold">
                  {rating.score.toFixed(1)}
                </span>
                <span className="flex flex-col gap-1">
                  <Stars score={rating.score} className="text-xl" />
                  <span className="flex items-center gap-1.5 text-sm">
                    <GoogleMark className="size-4" />
                    {reviewsDialog.summary(rating.count)}
                  </span>
                </span>
              </div>
            </Dialog.Description>
          </div>

          <ul className="flex-1 space-y-4 overflow-y-auto p-6 md:px-8">
            {reviews.map((review) => (
              <li key={review.url} className="rounded-card bg-light-grey p-5">
                <Stars score={5} className="text-base" />
                <blockquote className="mt-2 leading-relaxed">
                  “{review.quote}”
                </blockquote>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm">
                  <p>
                    <span className="font-bold">{review.author}</span>
                    <span className="text-dark-grey/70">
                      {" "}
                      · {review.posted}
                    </span>
                  </p>
                  <a
                    href={review.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-dark-grey/70 underline underline-offset-4 hover:text-dark-grey"
                  >
                    {reviewsDialog.readOneLabel}
                    <span className="sr-only">
                      {" "}
                      (review by {review.author}, opens in a new tab)
                    </span>
                  </a>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-lighter-grey p-6 md:px-8">
            <h3 className="text-lg font-bold">{reviewsDialog.ctaTitle}</h3>
            <div className="mt-3 flex flex-col gap-3">
              {quoteAction ?? (
                <Button
                  asChild
                  variant="primary"
                  size="wide"
                  className="w-full text-center"
                >
                  <Link href={QUOTE_HREF}>{reviewsDialog.ctaLabel}</Link>
                </Button>
              )}
              <Button
                asChild
                variant="outline"
                size="wide"
                className="inline-flex w-full items-center justify-center gap-2"
              >
                <a
                  href={rating.reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GoogleMark className="size-4" />
                  {reviewsDialog.readAllLabel(rating.count)}
                  <ExternalLink className="size-4" aria-hidden="true" />
                  <span className="sr-only"> (opens Google in a new tab)</span>
                </a>
              </Button>
            </div>
          </div>

          <Dialog.Close
            aria-label={reviewsDialog.closeLabel}
            className="absolute top-4 right-4 rounded-full p-2 hover:bg-light-grey"
          >
            <X className="size-5" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function ArrowButton({
  side,
  label,
  onClick,
}: {
  side: "left" | "right";
  label: string;
  onClick: () => void;
}) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "absolute top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-dark-grey shadow-md transition-opacity hover:opacity-100 focus-visible:opacity-100",
        "opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:group-has-focus-visible:opacity-100",
        side === "left"
          ? "-left-3 lg:-left-[18px]"
          : "-right-3 lg:-right-[18px]",
      )}
    >
      <Icon className="size-5" aria-hidden="true" />
    </button>
  );
}
