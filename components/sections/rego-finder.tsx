"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Combobox } from "@/components/ui/combobox";
import { regoFinder } from "@/content/design-e";
import { QUOTE_HREF } from "@/content/site";
import { BODY_TYPES, VEHICLE_MAKES, VEHICLE_MODELS } from "@/content/vehicles";
import { cn } from "@/lib/utils";

const REGO_PATTERN = /^[A-Z0-9]{1,6}$/;
const FIELD =
  "h-12 w-full rounded-lg border-2 border-dark-grey/40 bg-white px-3 text-dark-grey outline-none placeholder:text-dark-grey/30 focus:border-dark-grey";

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
  const [car, setCar] = useState({ year: "", make: "", model: "", body: "" });
  const onRed = tone === "onRed";
  const valid = REGO_PATTERN.test(rego);
  const manualValid = /^(19|20)\d{2}$/.test(car.year) && car.make.trim() !== "" && car.model.trim() !== "";
  // Models follow the chosen make, as on the live quote app.
  const models = VEHICLE_MODELS[car.make] ?? [];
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
            toQuote({ year: car.year, make: car.make.trim(), model: car.model.trim(), body: car.body.trim() });
        }}
      >
        <p className={cn("font-bold", onRed ? "text-sm text-white" : "text-dark-grey")}>{regoFinder.manualTitle}</p>
        <div className="mt-2 grid grid-cols-[6rem_1fr] gap-2">
          <label className="block">
            <span className={cn("block text-xs", text)}>{regoFinder.yearLabel}</span>
            <input
              value={car.year}
              inputMode="numeric"
              maxLength={4}
              autoComplete="off"
              placeholder={regoFinder.placeholders.year}
              onChange={(event) => setCar({ ...car, year: event.target.value.replace(/\D/g, "") })}
              className={cn(FIELD, "mt-1")}
            />
          </label>
          <Combobox
            label={regoFinder.makeLabel}
            value={car.make}
            onChange={(make) => setCar({ ...car, make, model: make === car.make ? car.model : "" })}
            options={VEHICLE_MAKES}
            placeholder={regoFinder.placeholders.make}
            labelClassName={cn("text-xs", text)}
            inputClassName={FIELD}
          />
        </div>
        <div className="mt-2 space-y-2">
          <Combobox
            label={regoFinder.modelLabel}
            value={car.model}
            onChange={(model) => setCar({ ...car, model })}
            options={models}
            disabled={models.length === 0}
            placeholder={models.length ? regoFinder.placeholders.model : regoFinder.chooseMakeFirst}
            labelClassName={cn("text-xs", text)}
            inputClassName={FIELD}
          />
          <Combobox
            label={regoFinder.bodyLabel}
            value={car.body}
            onChange={(body) => setCar({ ...car, body })}
            options={BODY_TYPES}
            placeholder={regoFinder.placeholders.body}
            labelClassName={cn("text-xs", text)}
            inputClassName={FIELD}
          />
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
        {onRed ? (
          // On the red panel the heading is the call to action; the plate keeps its own label for screen readers.
          <p className="text-xl font-bold text-white">{regoFinder.onRedHeading}</p>
        ) : (
          <label htmlFor={`rego-${tone}`} className="block font-bold text-dark-grey">
            {regoFinder.label}
          </label>
        )}
        <div className={cn("flex gap-2", onRed ? "mt-2 flex-col sm:flex-row" : "mt-3")}>
          {/* A number plate: white, dotted corners, big spaced letters. */}
          {/* On red the plate takes most of the row, with a solid black edge so it stands out. */}
          <div
            className={cn(
              "relative rounded-lg bg-white",
              onRed ? "h-16 w-full border-[3px] border-black sm:flex-1" : "h-14 flex-1 border-2 border-dark-grey/40",
            )}
          >
            {["top-2 left-2", "top-2 right-2", "bottom-2 left-2", "right-2 bottom-2"].map((spot) => (
              <span key={spot} aria-hidden="true" className={cn("absolute size-1.5 rounded-full", onRed ? "bg-black" : "bg-dark-grey/30", spot)} />
            ))}
            <input
              id={`rego-${tone}`}
              aria-label={onRed ? regoFinder.label : undefined}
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
              className={cn(
                "size-full bg-transparent text-center font-bold text-dark-grey uppercase outline-none placeholder:font-normal placeholder:text-dark-grey/25",
                onRed ? "text-4xl tracking-wide" : "text-3xl tracking-[0.2em]",
              )}
            />
          </div>
          <button
            type="submit"
            className={cn(
              "shrink-0 font-bold hover:opacity-80",
              // On red it matches the site's pill buttons (white, red text); the plate keeps its squarer shape.
              onRed ? "h-16 rounded-full bg-white px-8 text-lg whitespace-nowrap text-primary" : "h-14 rounded-lg bg-black px-6 text-white",
            )}
          >
            {onRed ? regoFinder.onRedFindLabel : regoFinder.findLabel}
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
