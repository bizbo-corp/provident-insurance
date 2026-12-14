import { createLucideIcon, ShieldCheck } from "lucide-react";

/**
 * Line icons for the claim tiles, drawn in Lucide's 24px grid so they take the same props
 * (size, strokeWidth, className) and sit beside Lucide's own. Modelled on the icons on the live
 * claims page: a car with a dollar coin, a fist holding a spanner, an umbrella, a shield with a tick.
 */

/** A car from the front, its right side tucked behind a dollar coin. */
export const CarCoinIcon = createLucideIcon("car-coin", [
  ["path", { d: "M4.5 10l1.3-3.4A1.5 1.5 0 0 1 7.2 5.5h6.1a1.5 1.5 0 0 1 1.4 1L16 10", key: "roof" }],
  ["path", { d: "M16 10H4a1.5 1.5 0 0 0-1.5 1.5v3A1.5 1.5 0 0 0 4 16h8.5", key: "body" }],
  ["path", { d: "M4.5 10 3 9M16 10l1.5-1", key: "mirrors" }],
  ["path", { d: "M5 13h1.5", key: "light" }],
  ["path", { d: "M4.5 16v2", key: "wheel" }],
  ["circle", { cx: "17.5", cy: "16.5", r: "4.5", key: "coin" }],
  [
    "path",
    {
      d: "M19 14.9c-.3-.4-.9-.7-1.5-.7-.9 0-1.5.5-1.5 1.1 0 .7.7.9 1.5 1.1.9.2 1.6.5 1.6 1.2 0 .6-.7 1.1-1.6 1.1-.7 0-1.3-.3-1.6-.8",
      key: "dollar",
    },
  ],
  ["path", { d: "M17.5 13.2v1M17.5 18.8v1", key: "dollar-ends" }],
]);

export const HandSpannerIcon = createLucideIcon("hand-spanner", [
  ["rect", { x: "2.5", y: "12", width: "3.5", height: "8.5", rx: "0.5", key: "cuff" }],
  ["path", { d: "M6 13h3l2.5-1.5h5a1.5 1.5 0 0 1 0 3h-1", key: "index" }],
  ["path", { d: "M15.5 14.5h1.5a1.5 1.5 0 0 1 0 3h-1.5", key: "middle" }],
  ["path", { d: "M15.5 17.5h1a1.5 1.5 0 0 1 0 3H6", key: "ring" }],
  ["path", { d: "M13.5 11.5V6.8M15.5 11.5V6.8", key: "shaft" }],
  ["path", { d: "M13.5 6.8A2.6 2.6 0 0 1 12 4.4V2.5l1.6 1.4h1.8L17 2.5v1.9a2.6 2.6 0 0 1-1.5 2.4", key: "jaw" }],
]);

/** An open umbrella with a scalloped edge, two ribs and a hooked handle. */
export const ClaimUmbrellaIcon = createLucideIcon("claim-umbrella", [
  ["path", { d: "M3 12a9 9 0 0 1 18 0 2.25 2.25 0 0 0-4.5 0 2.25 2.25 0 0 0-4.5 0 2.25 2.25 0 0 0-4.5 0A2.25 2.25 0 0 0 3 12", key: "canopy" }],
  ["path", { d: "M12 3c-2.5 2.5-4 5.5-4.5 9M12 3c2.5 2.5 4 5.5 4.5 9", key: "ribs" }],
  ["path", { d: "M12 3V1.8", key: "tip" }],
  ["path", { d: "M12 12v7.2a1.6 1.6 0 0 1-3.2 0", key: "handle" }],
]);
export const ClaimShieldIcon = ShieldCheck;
