"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Combobox } from "@/components/ui/combobox";
import { useDesign } from "@/components/variants/variant-provider";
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
  // Design G tries a flat, borderless plate; everything else is shared with E and F.
  const flatPlate = useDesign() === "g";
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
    <div className={cn("w-full", !onRed && "max-w-md", className)}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          find();
        }}
      >
        {onRed ? (
          <>
            {/* Each line does one job: the label says where to start, the button says what you get, the note says how long. */}
            <label htmlFor={`rego-${tone}`} className="block text-xl font-bold text-white">
              {regoFinder.onRedHeading}
            </label>
            {/*
              A real plate (white, screw holes, a faint see-through edge against the red) beside the design
              system's white pill button, which fills the rest of the row. White on red makes "Get my quote"
              the strongest thing on the page.
            */}
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              {/*
                The edge is 3px of 30% black over the red (bg-clip-padding keeps the white out from under it),
                so it reads as a darker red. Dark grey screw holes sit on the centres of the 14px corner radius:
                14px radius - 3px border - 4px dot radius = 7px in.
              */}
              <div
                className={cn(
                  "relative h-16 rounded-[14px] sm:w-[266px] sm:shrink-0",
                  flatPlate
                    ? // Design G: a flat take on a plate. No border; a hard-stop (no blur) split from white to the
                      // light-grey token, and an inset rim drawn with zero-blur shadows: 5px of white, then a 2px grey line.
                      "bg-[linear-gradient(to_bottom,white_50%,var(--color-light-grey)_50%)] shadow-[inset_0_0_0_5px_white,inset_0_0_0_7px_var(--color-lighter-grey)]"
                    : "border-[3px] border-black/30 bg-white bg-clip-padding",
                )}
              >
                {(flatPlate
                  ? ["top-[10px] left-[10px]", "top-[10px] right-[10px]", "bottom-[10px] left-[10px]", "right-[10px] bottom-[10px]"]
                  : ["top-[7px] left-[7px]", "top-[7px] right-[7px]", "bottom-[7px] left-[7px]", "right-[7px] bottom-[7px]"]
                ).map((spot) => (
                  <span key={spot} aria-hidden="true" className={cn("absolute size-[8px] rounded-full bg-dark-grey/80", spot)} />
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
                  className="size-full bg-transparent px-[24px] text-center font-rego text-[42px] font-bold tracking-[0.06em] text-dark-grey uppercase outline-none placeholder:text-dark-grey/25"
                />
              </div>
              <Button
                type="submit"
                variant="white"
                className="inline-flex h-16 flex-1 items-center justify-center gap-2 px-6 text-xl font-bold whitespace-nowrap shadow-md hover:opacity-90"
              >
                {regoFinder.onRedFindLabel}
                <ArrowRight className="size-5" aria-hidden="true" />
              </Button>
            </div>
          </>
        ) : (
          <>
            <label htmlFor={`rego-${tone}`} className="block font-bold text-dark-grey">
              {regoFinder.label}
            </label>
            <div className="mt-3 flex gap-2">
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
          </>
        )}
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
        <p className={cn("text-sm", onRed ? "mt-4 text-white" : "mt-3 text-dark-grey")}>
          {onRed && <span className="font-bold">{regoFinder.timeNote} </span>}
          {onRed ? regoFinder.onRedNoRegoLabel : regoFinder.noRegoLabel}{" "}
          <button type="button" className="font-bold underline underline-offset-4" onClick={switchToManual}>
            {regoFinder.noRegoLink}
          </button>
        </p>
      )}
    </div>
  );
}
