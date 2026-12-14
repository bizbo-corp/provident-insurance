"use client";

import { ArrowRight, LoaderCircle, Phone } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Combobox } from "@/components/ui/combobox";
import { regoFinder } from "@/content/design-h";
import { PHONE, QUOTE_HREF } from "@/content/site";
import { BODY_TYPES, VEHICLE_MAKES, VEHICLE_MODELS } from "@/content/vehicles";
import { cn } from "@/lib/utils";

const REGO_PATTERN = /^[A-Z0-9]{1,7}$/;

/** Where finding the car has got to, so the pop-up can title each stage. */
export type RegoStage = "search" | "exact" | "duplicate" | "none" | "down" | "outage" | "manual";
type LookupResult = "exact" | "duplicate" | "none" | "down" | "outage";

/**
 * Stands in for the live registration lookup. For demos, the plate's first letter picks the answer:
 * D gives two matching records to choose from, N gives no match, anything else an exact match.
 * Any plate with an S in it (such as SSS123) plays the lookup being down, whatever its first letter.
 * Any plate with an X in it (such as XXX123) plays the whole quote system being down, and wins over S.
 */
export function lookupRego(rego: string): LookupResult {
  if (rego.includes("X")) return "outage";
  if (rego.includes("S")) return "down";
  if (rego.startsWith("D")) return "duplicate";
  if (rego.startsWith("N")) return "none";
  return "exact";
}
/** Plate lettering scales with the plate (container query), so seven characters fill the width between the screw holes. 7 characters of Arial bold at 0.06em tracking measure about 5.1em. Capped at 44px so wide plates (full-width on phones) keep letters within the 64px plate height. */
/** Design H's dark plate, shared by the red card and the quote modal. */
const DARK_PLATE =
  "bg-[linear-gradient(to_bottom,var(--color-dark-grey),color-mix(in_srgb,var(--color-dark-grey)_94%,black))] shadow-md";
const DARK_PLATE_TEXT = "text-white/90 caret-white placeholder:text-white/35";
/** Screw caps on the dark plate: a little darker than the plate so they read, the same on every plate. */
const DARK_SCREW = "bg-black/45";
const PLATE_TEXT = "font-rego font-bold tracking-[0.06em] text-[min(44px,calc((100cqw-40px)/5.1))]";
const FIELD =
  "h-12 w-full rounded-lg border-2 border-dark-grey/40 bg-white px-3 text-dark-grey outline-none placeholder:text-dark-grey/30 focus:border-dark-grey";

/**
 * Design H: the quote form's first question, brought forward. Finding a car shows
 * what was found, and Next carries the rego into the quote form. `tone` suits
 * either a white modal or the red hero panel.
 */
export function RegoFinder({
  tone = "light",
  className,
  initialRego = "",
  onFind,
  onStageChange,
  initialManual = false,
  onManual,
  titled = false,
}: {
  tone?: "light" | "onRed";
  className?: string;
  /** Opens with this rego already searched, such as one handed over from the red card. */
  initialRego?: string;
  /** When set, a valid search calls this instead of showing the result here (the red card hands off to the modal). */
  onFind?: (rego: string) => void;
  /** Lets the modal match its title to the stage, such as "Is this your car?" once one is found. */
  onStageChange?: (stage: RegoStage) => void;
  /** Opens straight on the car's details, such as from the red card's "Enter make and model". */
  initialManual?: boolean;
  /** When set, "Enter make and model" calls this instead of showing the form here (the red card opens the modal). */
  onManual?: () => void;
  /** The modal titles each stage itself, so the form leaves out its own heading. */
  titled?: boolean;
}) {
  const router = useRouter();
  const [rego, setRego] = useState(initialRego);
  const [result, setResult] = useState<LookupResult | null>(
    REGO_PATTERN.test(initialRego) ? lookupRego(initialRego) : null,
  );
  // With two matching records, which one is theirs.
  const [choice, setChoice] = useState<number | null>(null);
  // The red card's button shows a brief "searching" state before the modal opens.
  const [searching, setSearching] = useState(false);
  const [manual, setManual] = useState(initialManual);
  const stage: RegoStage = manual ? "manual" : (result ?? "search");
  // With the lookup down, the car's details stand in for the rego, below a note saying why.
  const down = !manual && result === "down";
  useEffect(() => onStageChange?.(stage), [stage, onStageChange]);
  const [car, setCar] = useState({ year: "", make: "", model: "", body: "" });
  const onRed = tone === "onRed";
  const plateRef = useRef<HTMLInputElement>(null);

  // Desktop only: put the cursor in the plate on load so people can just start typing. Skipped on touch
  // screens (focusing pops the keyboard over the page) and when arriving at an #anchor. MYREGO fades in
  // with CSS alone (see the input's animation), so there's no script for that.
  useEffect(() => {
    if (!onRed || window.location.hash) return;
    if (!window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) return;
    plateRef.current?.focus({ preventScroll: true });
  }, [onRed]);
  const valid = REGO_PATTERN.test(rego);
  const manualValid = /^(19|20)\d{2}$/.test(car.year) && car.make.trim() !== "" && car.model.trim() !== "";
  // Models follow the chosen make, as on the live quote app.
  const models = VEHICLE_MODELS[car.make] ?? [];
  const text = onRed ? "text-white" : "text-dark-grey";

  const [hint, setHint] = useState(false);
  // Always looks ready. With too few characters it just points back at the plate.
  const find = () => {
    setHint(!valid);
    if (valid && onFind) {
      if (searching) return;
      setSearching(true);
      window.setTimeout(() => {
        setSearching(false);
        onFind(rego);
      }, 700);
    }
    else if (valid) {
      setChoice(null);
      setResult(lookupRego(rego));
    }
    else document.getElementById(`rego-${tone}`)?.focus();
  };
  const toQuote = (params: Record<string, string>) =>
    router.push(`${QUOTE_HREF}?${new URLSearchParams(params)}`);
  const switchToManual = () => {
    if (onManual) return onManual();
    setManual(true);
    setResult(null);
  };
  const searchAgain = () => {
    setResult(null);
    window.setTimeout(() => document.getElementById(`rego-${tone}`)?.focus());
  };

  if (manual || down) {
    return (
      <form
        className={cn("w-full", !onRed && "max-w-md", className)}
        onSubmit={(event) => {
          event.preventDefault();
          if (manualValid)
            toQuote({ year: car.year, make: car.make.trim(), model: car.model.trim(), body: car.body.trim() });
        }}
      >
        {down && (
          // A calm note, not an error: nothing they did, and the way on is right below it.
          <div role="status" className="mb-5 rounded-card bg-light-grey p-5 text-dark-grey">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <SmallPlate rego={rego} />
              <div className="min-w-0">
                <p className="leading-tight font-bold">{regoFinder.lookupDown.title}</p>
                <p className="mt-1 text-sm leading-snug">{regoFinder.lookupDown.body}</p>
              </div>
            </div>
          </div>
        )}
        {!titled && (
          <p className={cn("font-bold", onRed ? "text-sm text-white" : "text-dark-grey")}>
            {down ? regoFinder.lookupDown.prompt : regoFinder.manualTitle}
          </p>
        )}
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
        {down ? (
          <p className={cn("mt-3 text-sm", text)}>
            <button type="button" className="underline underline-offset-4" onClick={searchAgain}>
              {regoFinder.lookupDown.retryLink}
            </button>
          </p>
        ) : (
          <p className={cn("mt-3 text-sm", text)}>
            {regoFinder.knowRegoLabel}{" "}
            <button type="button" className="underline underline-offset-4" onClick={() => setManual(false)}>
              {regoFinder.knowRegoLink}
            </button>
          </p>
        )}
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
            {/* A keyline and a generous gap set the form apart from the headline and subheading above. */}
            <label htmlFor={`rego-${tone}`} className="mt-4 block border-t border-white/35 pt-8 text-xl font-bold text-white">
              {regoFinder.onRedHeading}
            </label>
            {/*
              A dark plate (logo grey, screw caps) beside the design system's white pill button, split 50/50 so the
              rego reads as the real first step. The white button on red makes "Get my quote" the strongest thing on the page.
            */}
            <div className="mt-3 grid gap-4 sm:grid-cols-2 sm:gap-6">
              {/* Screw holes sit on each corner's diagonal, like a real plate. */}
              <div
                className={cn(
                  "@container relative h-16 min-w-0 rounded-[7px]",
                  // The plate carries the focus ring (the shared --focus-ring colour, white on the red card).
                  "focus-within:outline-2 focus-within:outline-offset-[3px] focus-within:outline-(--focus-ring)",
                  // A dark plate in the logo grey (dark-grey, #4A4B4C), with a barely-there top-to-bottom gradient
                  // (the bottom is 6% darker) and the same soft shadow (shadow-md) as the button and review cards.
                  DARK_PLATE,
                )}
              >
                {["top-[9px] left-[10px]", "top-[9px] right-[10px]", "bottom-[9px] left-[10px]", "right-[10px] bottom-[9px]"].map((spot) => (
                  // Subtle screw caps, a touch darker than the plate.
                  <span key={spot} aria-hidden="true" className={cn("absolute size-[6px] rounded-full", DARK_SCREW, spot)} />
                ))}
                <input
                  ref={plateRef}
                  id={`rego-${tone}`}
                  data-plate-input
                  value={rego}
                  maxLength={7}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder={regoFinder.placeholder}
                  onChange={(event) => {
                    setRego(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""));
                    setResult(null);
                    setHint(false);
                  }}
                  className={cn(
                    "size-full bg-transparent px-[20px] text-center uppercase outline-none motion-safe:animate-[reveal-in_900ms_ease-out_250ms_both]",
                    PLATE_TEXT,
                    // Near-white lettering on the grey plate; the placeholder is a soft white that sits back.
                    DARK_PLATE_TEXT,
                  )}
                />
              </div>
              <Button
                type="submit"
                variant="white"
                aria-busy={searching}
                className="inline-flex h-16 min-w-0 items-center justify-center gap-2 px-4 text-lg font-bold whitespace-nowrap shadow-md hover:opacity-90 md:px-4"
              >
                {searching ? (
                  <>
                    <LoaderCircle className="size-5 motion-safe:animate-spin" aria-hidden="true" />
                    {regoFinder.searchingLabel}
                  </>
                ) : (
                  regoFinder.onRedFindLabel
                )}
              </Button>
            </div>
          </>
        ) : result ? null : (
          <>
            <label htmlFor={`rego-${tone}`} className="block font-bold text-dark-grey">
              {regoFinder.label}
            </label>
            {/* Same build as the red card: a plate with screw holes beside a pill button, split 50/50. */}
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div
                className={cn(
                  "@container relative h-16 min-w-0 rounded-[7px]",
                  DARK_PLATE,
                  "focus-within:outline-2 focus-within:outline-offset-[3px] focus-within:outline-(--focus-ring)",
                )}
              >
                {["top-[6px] left-[6px]", "top-[6px] right-[6px]", "bottom-[6px] left-[6px]", "right-[6px] bottom-[6px]"].map((spot) => (
                  <span
                    key={spot}
                    aria-hidden="true"
                    className={cn("absolute size-[6px] rounded-full", DARK_SCREW, spot)}
                  />
                ))}
                <input
                  id={`rego-${tone}`}
                  data-plate-input
                  value={rego}
                  maxLength={7}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder={regoFinder.placeholder}
                  onChange={(event) => {
                    setRego(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""));
                    setResult(null);
                    setHint(false);
                  }}
                  className={cn(
                    "size-full bg-transparent px-[20px] text-center uppercase outline-none",
                    PLATE_TEXT,
                    DARK_PLATE_TEXT,
                  )}
                />
              </div>
              <Button
                type="submit"
                variant="primary"
                className="inline-flex h-16 min-w-0 items-center justify-center gap-2 px-4 text-lg font-bold whitespace-nowrap md:px-4"
              >
                {regoFinder.findLabel}
                <ArrowRight className="size-5" aria-hidden="true" />
              </Button>
            </div>
          </>
        )}
      </form>

      <div aria-live="polite">
        {hint && <p className={cn("mt-2 text-sm font-bold", text)}>{regoFinder.hintLabel}</p>}
      </div>

      {result === "exact" ? (
        /*
         * One confirmation group (common region): their rego as a plate beside the car it matched, with the
         * "not your car?" escape hatches inside the same card, so everything about this car sits together.
         * The single primary action follows on its own, full width, bold, with an arrow.
         */
        <div aria-live="polite">
          <div className="rounded-card bg-light-grey p-5 text-dark-grey">
            {/* On phones the plate sits above the car, so the model name has the full width. */}
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <SmallPlate rego={rego} />
              <div className="min-w-0">
                <p className="text-lg leading-tight font-bold">{regoFinder.sampleVehicle.title}</p>
                <p className="mt-1 text-sm leading-snug text-dark-grey/70">{regoFinder.sampleVehicle.detail}</p>
              </div>
            </div>
            <NotYours onSearchAgain={searchAgain} onManual={switchToManual} />
          </div>
          <ConfirmButton onRed={onRed} confirm onClick={() => toQuote({ rego })} />
        </div>
      ) : result === "duplicate" ? (
        // Two records match this plate, as the live quote app shows them: pick the right model, then carry on.
        <div aria-live="polite">
          <div className="rounded-card bg-light-grey p-5 text-dark-grey">
            <div className="flex items-center gap-4">
              <SmallPlate rego={rego} />
              <p className="text-lg leading-tight font-bold">
                <span className="font-normal">{regoFinder.duplicate.foundLabel}</span> {regoFinder.duplicate.found}
              </p>
            </div>
            <fieldset className="mt-4">
              <legend className="text-sm">{regoFinder.duplicate.prompt}</legend>
              <div className="mt-3 space-y-2">
                {regoFinder.duplicate.options.map((option, index) => (
                  <label
                    key={option}
                    className={cn(
                      "flex cursor-pointer items-start gap-3 rounded-lg border-2 bg-white p-3 text-sm leading-snug",
                      choice === index ? "border-dark-grey" : "border-transparent hover:border-dark-grey/30",
                    )}
                  >
                    <input
                      type="radio"
                      name={`rego-match-${tone}`}
                      checked={choice === index}
                      onChange={() => setChoice(index)}
                      className="mt-0.5 size-4 shrink-0 accent-dark-grey"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>
            <NotYours onSearchAgain={searchAgain} onManual={switchToManual} />
          </div>
          <ConfirmButton
            onRed={onRed}
            disabled={choice === null}
            onClick={() =>
              choice !== null &&
              toQuote({ rego, found: regoFinder.duplicate.found, model: regoFinder.duplicate.options[choice] })
            }
          />
        </div>
      ) : result === "outage" ? (
        // The whole system is down: no way on today, so say so calmly, ask them to come back, and offer the phone.
        <div role="status">
          <div className="rounded-card bg-light-grey p-5 text-dark-grey">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <SmallPlate rego={rego} />
              <div className="min-w-0">
                <p className="leading-tight font-bold">{regoFinder.outage.title}</p>
                <p className="mt-1 text-sm leading-snug">{regoFinder.outage.body}</p>
              </div>
            </div>
          </div>
          <Button
            asChild
            variant={onRed ? "white" : "primary"}
            className="mt-6 inline-flex h-16 w-full items-center justify-center gap-2 text-lg font-bold"
          >
            <a href={`tel:${PHONE.replace(/\s/g, "")}`}>
              <Phone className="size-5" aria-hidden="true" />
              {regoFinder.outage.callLabel} {PHONE}
            </a>
          </Button>
          <p className="mt-4 text-center text-sm">
            <button type="button" className="underline underline-offset-4" onClick={searchAgain}>
              {regoFinder.outage.retryLink}
            </button>
          </p>
        </div>
      ) : result === "none" ? (
        // No record for this plate: say so plainly and offer the two ways on.
        <div aria-live="polite">
          <div className="rounded-card bg-light-grey p-5 text-dark-grey">
            <div className="flex items-center gap-4">
              <SmallPlate rego={rego} />
              <p className="text-sm leading-snug">{regoFinder.noResult.body}</p>
            </div>
          </div>
          <Button
            variant={onRed ? "white" : "primary"}
            className="mt-6 inline-flex h-16 w-full items-center justify-center gap-2 text-lg font-bold"
            onClick={switchToManual}
          >
            {regoFinder.noRegoLink}
            <ArrowRight className="size-5" aria-hidden="true" />
          </Button>
          <p className="mt-4 text-center text-sm">
            <button type="button" className="underline underline-offset-4" onClick={searchAgain}>
              {regoFinder.searchAgainLabel}
            </button>
          </p>
        </div>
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

/** The rego as a small dark plate, its letters sized to their own length. */
function SmallPlate({ rego }: { rego: string }) {
  return (
    <div
      className={cn(
        "@container relative flex h-14 w-[11rem] shrink-0 items-center justify-center rounded-[7px]",
        DARK_PLATE,
      )}
    >
      {["top-[5px] left-[5px]", "top-[5px] right-[5px]", "bottom-[5px] left-[5px]", "right-[5px] bottom-[5px]"].map((spot) => (
        <span key={spot} aria-hidden="true" className={cn("absolute size-[6px] rounded-full", DARK_SCREW, spot)} />
      ))}
      {/*
        The rego is a fixed value, so its size follows its own length: shorter regos get bigger
        letters, up to the plate's height (34px), while 7 characters still fit between the screw holes.
      */}
      <span
        className="px-[20px] font-rego font-bold tracking-[0.06em] text-white/90"
        style={{ fontSize: `min(34px, calc((100cqw - 40px) / ${(Math.max(rego.length, 4) * 0.69).toFixed(2)}))` }}
      >
        {rego}
      </span>
    </div>
  );
}

/** "Not your car? Search again or enter your car's details", inside the result card. */
function NotYours({ onSearchAgain, onManual }: { onSearchAgain: () => void; onManual: () => void }) {
  return (
    <p className="mt-4 border-t border-lighter-grey pt-4 text-sm">
      <span className="font-bold">{regoFinder.notYoursTitle}</span>{" "}
      <button type="button" className="underline underline-offset-4" onClick={onSearchAgain}>
        {regoFinder.searchAgainLabel}
      </button>{" "}
      or{" "}
      <button type="button" className="underline underline-offset-4" onClick={onManual}>
        {regoFinder.manualLabel}
      </button>
    </p>
  );
}

/** The one main action once the car is known: full width, bold, with an arrow. */
function ConfirmButton({
  onRed,
  onClick,
  disabled = false,
  confirm = false,
}: {
  onRed: boolean;
  onClick: () => void;
  disabled?: boolean;
  /** Marks the button the modal focuses on opening. */
  confirm?: boolean;
}) {
  return (
    <Button
      variant={onRed ? "white" : "primary"}
      disabled={disabled}
      className="mt-6 inline-flex h-16 w-full items-center justify-center gap-2 text-lg font-bold disabled:cursor-not-allowed disabled:opacity-50"
      {...(confirm ? { "data-confirm-car": true } : {})}
      onClick={onClick}
    >
      {regoFinder.nextLabel}
      <ArrowRight className="size-5" aria-hidden="true" />
    </Button>
  );
}
