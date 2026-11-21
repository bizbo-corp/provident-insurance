"use client";

import { ArrowRight, LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Combobox } from "@/components/ui/combobox";
import { useDesign } from "@/components/variants/variant-provider";
import { regoFinder } from "@/content/design-e";
import { QUOTE_HREF } from "@/content/site";
import { BODY_TYPES, VEHICLE_MAKES, VEHICLE_MODELS } from "@/content/vehicles";
import { cn } from "@/lib/utils";

const REGO_PATTERN = /^[A-Z0-9]{1,7}$/;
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
 * Design E: the quote form's first question, brought forward. Finding a car shows
 * what was found, and Next carries the rego into the quote form. `tone` suits
 * either a white modal or the red hero panel.
 */
export function RegoFinder({
  tone = "light",
  className,
  initialRego = "",
  onFind,
  onFoundChange,
}: {
  tone?: "light" | "onRed";
  className?: string;
  /** Opens with this rego already searched, such as one handed over from the red card. */
  initialRego?: string;
  /** When set, a valid search calls this instead of showing the result here (the red card hands off to the modal). */
  onFind?: (rego: string) => void;
  /** Lets the modal match its title to the stage: "Is this your car?" once one is found. */
  onFoundChange?: (found: boolean) => void;
}) {
  const router = useRouter();
  const [rego, setRego] = useState(initialRego);
  const [found, setFound] = useState(REGO_PATTERN.test(initialRego));
  useEffect(() => onFoundChange?.(found), [found, onFoundChange]);
  // The red card's button shows a brief "searching" state before the modal opens.
  const [searching, setSearching] = useState(false);
  const [manual, setManual] = useState(false);
  const [car, setCar] = useState({ year: "", make: "", model: "", body: "" });
  const onRed = tone === "onRed";
  // Design G tries a flat, borderless plate; everything else is shared with E and F.
  const design = useDesign();
  const blackPlate = design === "h";
  // G and H both use the flat plate shape; H makes it a black NZ plate so the white button stands out.
  const flatPlate = design === "g" || blackPlate;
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
    else if (valid) setFound(true);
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
            {/* A keyline and a generous gap set the form apart from the headline and subheading above. */}
            <label htmlFor={`rego-${tone}`} className="mt-4 block border-t border-white/35 pt-8 text-xl font-bold text-white">
              {regoFinder.onRedHeading}
            </label>
            {/*
              A real plate (white, screw holes, a faint see-through edge against the red) and the design
              system's white pill button, split 50/50 so the rego reads as the real first step. White on red makes "Get my quote"
              the strongest thing on the page.
            */}
            <div className="mt-3 grid gap-4 sm:grid-cols-2 sm:gap-6">
              {/*
                The edge is 3px of 30% black over the red (bg-clip-padding keeps the white out from under it),
                so it reads as a darker red. Screw holes sit on each corner's diagonal, 11px in from the outer edge on both axes, like a real
                plate. (Dead on the 7px radius centre would jam them into the corner.) F: 11 - 3 border - 3 = 5px; G: 8px.
              */}
              <div
                className={cn(
                  "@container relative h-16 min-w-0 rounded-[7px]",
                  // Focused: a thin, faint white halo set 6px out, clear of the 4px shadow, so it just says "type here".
                  blackPlate
                    ? // H: the plate carries the focus ring (the shared --focus-ring colour, white on the red card).
                      "focus-within:outline-2 focus-within:outline-offset-[3px] focus-within:outline-(--focus-ring)"
                    : "focus-within:outline-2 focus-within:outline-offset-[6px] focus-within:outline-white/50",
                  flatPlate
                    ? // Design G: a flat plate, white on the red with no border or shadow.
                      blackPlate
                      ? // Design H: a dark plate in the logo grey (dark-grey, #4A4B4C), with a barely-there top-to-bottom
                        // gradient (the bottom is 6% darker) and the same soft shadow (shadow-md) as the button and review cards.
                        DARK_PLATE
                      : "bg-white"
                    : "border-[3px] border-black/30 bg-white bg-clip-padding",
                )}
              >
                {(blackPlate
                  ? ["top-[9px] left-[10px]", "top-[9px] right-[10px]", "bottom-[9px] left-[10px]", "right-[10px] bottom-[9px]"]
                  : flatPlate
                  ? ["top-[8px] left-[8px]", "top-[8px] right-[8px]", "bottom-[8px] left-[8px]", "right-[8px] bottom-[8px]"]
                  : ["top-[5px] left-[5px]", "top-[5px] right-[5px]", "bottom-[5px] left-[5px]", "right-[5px] bottom-[5px]"]
                ).map((spot) => (
                  <span key={spot} aria-hidden="true" className={cn(
                      "absolute size-[6px] rounded-full",
                      // H: subtle screw caps, a touch darker than the plate.
                      blackPlate ? DARK_SCREW : flatPlate && !rego ? "bg-dark-grey/40" : "bg-dark-grey/80",
                      spot,
                    )} />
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
                    setFound(false);
                    setHint(false);
                  }}
                  className={cn(
                    "size-full bg-transparent px-[20px] text-center uppercase outline-none motion-safe:animate-[reveal-in_900ms_ease-out_250ms_both]",
                    PLATE_TEXT,
                    blackPlate
                      ? // H: near-white lettering on the grey plate; the placeholder is a soft white that sits back.
                        DARK_PLATE_TEXT
                      : "text-dark-grey placeholder:text-dark-grey/40",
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
                  <>
                    {regoFinder.onRedFindLabel}
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </>
                )}
              </Button>
            </div>
          </>
        ) : found ? null : (
          <>
            <label htmlFor={`rego-${tone}`} className="block font-bold text-dark-grey">
              {regoFinder.label}
            </label>
            {/* Same build as the red card: a plate with screw holes beside a pill button, split 50/50. */}
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div
                className={cn(
                  "@container relative h-16 min-w-0 rounded-[7px]",
                  blackPlate
                    ? cn(DARK_PLATE, "focus-within:outline-2 focus-within:outline-offset-[3px] focus-within:outline-(--focus-ring)")
                    : "border-2 border-dark-grey/30 bg-white",
                )}
              >
                {["top-[6px] left-[6px]", "top-[6px] right-[6px]", "bottom-[6px] left-[6px]", "right-[6px] bottom-[6px]"].map((spot) => (
                  <span
                    key={spot}
                    aria-hidden="true"
                    className={cn("absolute size-[6px] rounded-full", blackPlate ? DARK_SCREW : rego ? "bg-dark-grey/80" : "bg-dark-grey/40", spot)}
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
                    setFound(false);
                    setHint(false);
                  }}
                  className={cn(
                    "size-full bg-transparent px-[20px] text-center uppercase outline-none",
                    PLATE_TEXT,
                    blackPlate ? DARK_PLATE_TEXT : "text-dark-grey placeholder:text-dark-grey/40",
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

      {found ? (
        /*
         * One confirmation group (common region): their rego as a plate beside the car it matched, with the
         * "not your car?" escape hatches inside the same card, so everything about this car sits together.
         * The single primary action follows on its own, full width, bold, with an arrow like Get my quote.
         */
        <div aria-live="polite">
          <div className="rounded-card bg-light-grey p-5 text-dark-grey">
            <div className="flex items-center gap-4">
              <div
                className={cn(
                  "@container relative flex h-14 w-[11rem] shrink-0 items-center justify-center rounded-[7px]",
                  blackPlate ? DARK_PLATE : "border-2 border-dark-grey/30 bg-white",
                )}
              >
                {["top-[5px] left-[5px]", "top-[5px] right-[5px]", "bottom-[5px] left-[5px]", "right-[5px] bottom-[5px]"].map((spot) => (
                  <span key={spot} aria-hidden="true" className={cn("absolute size-[6px] rounded-full", blackPlate ? DARK_SCREW : "bg-dark-grey/70", spot)} />
                ))}
                {/*
                  The confirmed rego is a fixed value, so its size follows its own length: shorter regos get bigger
                  letters, up to the plate's height (34px), while 7 characters still fit between the screw holes.
                */}
                <span
                  className={cn("px-[20px] font-rego font-bold tracking-[0.06em]", blackPlate ? "text-white/90" : "text-dark-grey")}
                  style={{ fontSize: `min(34px, calc((100cqw - 40px) / ${(Math.max(rego.length, 4) * 0.69).toFixed(2)}))` }}
                >
                  {rego}
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-lg leading-tight font-bold">{regoFinder.sampleVehicle.title}</p>
                <p className="mt-1 text-sm leading-snug text-dark-grey/70">{regoFinder.sampleVehicle.detail}</p>
              </div>
            </div>
            <p className="mt-4 border-t border-lighter-grey pt-4 text-sm">
              <span className="font-bold">{regoFinder.notYoursTitle}</span>{" "}
              <button type="button" className="underline underline-offset-4" onClick={() => setFound(false)}>
                {regoFinder.searchAgainLabel}
              </button>{" "}
              or{" "}
              <button type="button" className="underline underline-offset-4" onClick={switchToManual}>
                {regoFinder.manualLabel}
              </button>
            </p>
          </div>
          <Button
            variant={onRed ? "white" : "primary"}
            className="mt-6 inline-flex h-16 w-full items-center justify-center gap-2 text-lg font-bold"
            data-confirm-car
            onClick={() => toQuote({ rego })}
          >
            {regoFinder.nextLabel}
            <ArrowRight className="size-5" aria-hidden="true" />
          </Button>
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
