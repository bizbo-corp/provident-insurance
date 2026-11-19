"use client";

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
  const [manual, setManual] = useState(false);
  const [car, setCar] = useState({ year: "", make: "", model: "" });
  const onRed = tone === "onRed";
  const valid = REGO_PATTERN.test(rego);
  const manualValid = /^(19|20)\d{2}$/.test(car.year) && car.make.trim() !== "";
  const text = onRed ? "text-white" : "text-dark-grey";

  const [hint, setHint] = useState(false);
  // Always looks ready. With too few characters it just points back at the plate.
  const find = () => {
    setHint(!valid);
    if (valid) setFound(true);
    else document.getElementById(`rego-${tone}`)?.focus();
  };
  const toQuote = (params: Record<string, string>) =>
    router.push(`${QUOTE_HREF}?${new URLSearchParams(params)}`);
  const switchToManual = () => {
    setManual(true);
    setFound(false);
  };

  if (manual) {
    return (
      <form
        className={cn("w-full max-w-md", className)}
        onSubmit={(event) => {
          event.preventDefault();
          if (manualValid)
            toQuote({ year: car.year, make: [car.make, car.model].map((part) => part.trim()).filter(Boolean).join(" ") });
        }}
      >
        <p className={cn("font-bold", onRed ? "text-sm text-white" : "text-dark-grey")}>{regoFinder.manualTitle}</p>
        <div className="mt-2 grid grid-cols-[5.5rem_1fr_1fr] gap-2">
          {(
            [
              ["year", regoFinder.yearLabel, "numeric"],
              ["make", regoFinder.makeLabel, "text"],
              ["model", regoFinder.modelLabel, "text"],
            ] as const
          ).map(([key, label, mode]) => (
            <label key={key} className="block">
              <span className={cn("text-xs", text)}>{label}</span>
              <input
                value={car[key]}
                inputMode={mode}
                maxLength={key === "year" ? 4 : 40}
                autoComplete="off"
                placeholder={regoFinder.placeholders[key]}
                onChange={(event) => setCar({ ...car, [key]: event.target.value })}
                className="mt-1 h-12 w-full rounded-lg border-2 border-dark-grey/40 bg-white px-3 text-dark-grey outline-none placeholder:text-dark-grey/30 focus:border-dark-grey"
              />
            </label>
          ))}
        </div>
        <Button
          type="submit"
          variant={onRed ? "white" : "primary"}
          size="wide"
          disabled={!manualValid}
          className="mt-4 w-full text-center disabled:cursor-not-allowed disabled:opacity-50"
        >
          {regoFinder.nextLabel}
        </Button>
        <p className={cn("mt-3 text-sm", text)}>
          {regoFinder.knowRegoLabel}{" "}
          <button type="button" className="underline underline-offset-4" onClick={() => setManual(false)}>
            {regoFinder.knowRegoLink}
          </button>
        </p>
      </form>
    );
  }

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
                setHint(false);
              }}
              className="size-full bg-transparent text-center text-3xl font-bold tracking-[0.2em] text-dark-grey uppercase outline-none placeholder:font-normal placeholder:text-dark-grey/25"
            />
          </div>
          <button
            type="submit"
            className="h-14 shrink-0 rounded-lg bg-black px-6 font-bold text-white hover:opacity-80"
          >
            {regoFinder.findLabel}
          </button>
        </div>
      </form>

      <div aria-live="polite">
        {hint && <p className={cn("mt-2 text-sm font-bold", text)}>{regoFinder.hintLabel}</p>}
        {found && (
          <div className="mt-4 rounded-card bg-light-grey p-4 text-dark-grey">
            <p className="text-lg leading-tight font-bold">{regoFinder.sampleVehicle.title}</p>
            <p className="mt-1 text-sm text-dark-grey/70">{regoFinder.sampleVehicle.detail}</p>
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
            <button type="button" className="underline underline-offset-4" onClick={switchToManual}>
              {regoFinder.manualLabel}
            </button>
          </p>
          <Button
            variant={onRed ? "white" : "primary"}
            size="wide"
            className="mt-4 w-full text-center"
            onClick={() => toQuote({ rego })}
          >
            {regoFinder.nextLabel}
          </Button>
        </>
      ) : (
        <p className={cn("mt-3 text-sm", onRed ? "text-white" : "text-dark-grey")}>
          {regoFinder.noRegoLabel}{" "}
          <button type="button" className="font-bold underline underline-offset-4" onClick={switchToManual}>
            {regoFinder.noRegoLink}
          </button>
        </p>
      )}
    </div>
  );
}
