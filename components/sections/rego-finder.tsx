"use client";

import { Car, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { regoFinder } from "@/content/design-e";
import { QUOTE_HREF } from "@/content/site";
import { cn } from "@/lib/utils";

const REGO_PATTERN = /^[A-Z0-9]{1,6}$/;

/**
 * Design E: the quote form's first question, brought forward. Finding a car shows
 * what was found, and Next carries the rego into the quote form. `tone` suits
 * either a white modal or the red hero panel.
 */
export function RegoFinder({ tone = "light", className }: { tone?: "light" | "onRed"; className?: string }) {
  const router = useRouter();
  const [rego, setRego] = useState("");
  const [found, setFound] = useState(false);
  const onRed = tone === "onRed";
  const valid = REGO_PATTERN.test(rego);

  const find = () => valid && setFound(true);
  const toQuote = (withRego: boolean) =>
    router.push(withRego ? `${QUOTE_HREF}?rego=${encodeURIComponent(rego)}` : QUOTE_HREF);

  return (
    <div className={cn("w-full max-w-md", className)}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          find();
        }}
      >
        <label htmlFor={`rego-${tone}`} className={cn("block font-bold", onRed ? "text-sm text-white" : "text-dark-grey")}>
          {regoFinder.label}
        </label>
        <div className={cn("flex gap-2", onRed ? "mt-2" : "mt-3")}>
          {/* A number plate: white, dotted corners, big spaced letters. */}
          <div className="relative h-14 flex-1 rounded-lg border-2 border-dark-grey/40 bg-white">
            {["top-2 left-2", "top-2 right-2", "bottom-2 left-2", "right-2 bottom-2"].map((spot) => (
              <span key={spot} aria-hidden="true" className={cn("absolute size-1.5 rounded-full bg-dark-grey/30", spot)} />
            ))}
            <input
              id={`rego-${tone}`}
              value={rego}
              maxLength={6}
              autoComplete="off"
              spellCheck={false}
              placeholder={regoFinder.placeholder}
              onChange={(event) => {
                setRego(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""));
                setFound(false);
              }}
              className="size-full bg-transparent text-center text-3xl font-bold tracking-[0.2em] text-dark-grey uppercase outline-none placeholder:font-normal placeholder:text-dark-grey/25"
            />
          </div>
          <button
            type="submit"
            disabled={!valid}
            aria-label={regoFinder.findLabel}
            className={cn(
              "flex size-14 shrink-0 items-center justify-center rounded-lg hover:opacity-75 disabled:cursor-not-allowed disabled:opacity-40",
              onRed ? "bg-white text-primary" : "bg-primary text-white",
            )}
          >
            <Search className="size-7" aria-hidden="true" />
          </button>
        </div>
      </form>

      <div aria-live="polite">
        {found && (
          <div className="mt-4 flex overflow-hidden rounded-card bg-white text-dark-grey shadow-md">
            <div className="flex w-20 shrink-0 items-center justify-center bg-light-grey">
              <Car className="size-9 text-dark-grey/60" aria-hidden="true" />
            </div>
            <div className="p-4">
              <p className="text-sm">{regoFinder.foundLabel}</p>
              <p className="text-lg leading-tight font-bold">{regoFinder.sampleVehicle.title}</p>
              <p className="mt-1 text-sm text-dark-grey/70">{regoFinder.sampleVehicle.detail}</p>
            </div>
          </div>
        )}
      </div>

      {found ? (
        <>
          <p className={cn("mt-3 text-sm", onRed ? "text-white" : "text-dark-grey")}>
            <span className="font-bold">{regoFinder.notYoursTitle}</span>{" "}
            <button type="button" className="underline underline-offset-4" onClick={() => setFound(false)}>
              {regoFinder.searchAgainLabel}
            </button>{" "}
            or{" "}
            <button type="button" className="underline underline-offset-4" onClick={() => toQuote(false)}>
              {regoFinder.manualLabel}
            </button>
          </p>
          <Button
            variant={onRed ? "white" : "primary"}
            size="wide"
            className="mt-4 w-full text-center"
            onClick={() => toQuote(true)}
          >
            {regoFinder.nextLabel}
          </Button>
        </>
      ) : (
        <p className={cn("mt-3 text-sm", onRed ? "text-white" : "text-dark-grey")}>
          {regoFinder.noRegoLabel}{" "}
          <button type="button" className="underline underline-offset-4" onClick={() => toQuote(false)}>
            {regoFinder.noRegoLink}
          </button>
        </p>
      )}
    </div>
  );
}
