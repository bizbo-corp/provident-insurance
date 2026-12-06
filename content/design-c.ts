import { PHONE } from "@/content/site";

/**
 * Copy for design C only. All of this is new copy, not on the live site. Facts come from the car
 * insurance FAQ "How do I lodge a Car Insurance claim?" and the live claim form
 * at /claim-policy, except "quickly and with a human touch", which is assumed.
 */
export type GlassStepPart = { text: string; href?: string; strong?: boolean };

export const designCHeroCta = "Get a quote";

export const claimInfo = {
  buttonLabel: "Make a claim",
  menuDescription: "Lodge online, sort a windscreen, or call us.",
  title: "Making a claim",
  intro: [
    "We handle claims quickly and with a human touch.",
    "Your claim is managed for us by NZ Claims Services, a New Zealand owned and operated team who'll look after it with care, from lodgement to completion.",
  ],
  phone: PHONE,
  phoneHref: `tel:${PHONE.replace(/\s/g, "")}`,
  callLabel: `Call ${PHONE}`,
  callPrompt: "Prefer to talk to someone?",
  checklistTitle: "Have these ready",
  checklistIntro:
    "The online form takes you through it step by step, and saves your progress on this device for 24 hours. Having these to hand makes it quicker:",
  checklist: [
    "Your policy number",
    "Your car's registration number",
    "When and where it happened",
    "The driver's licence number, and photos of the licence, front and back",
    "Photos of the damage",
    "Details of anyone else involved, and any witnesses",
    "The Police file number, if the Police attended",
  ],
  formLabel: "Lodge your claim online",
  formContinueLabel: "Continue to the claim form",
  formHref: "https://www.providentinsurance.co.nz/claim-policy",
  glass: {
    buttonLabel: "Windscreen or glass only",
    title: "Glass claims made super easy",
    intro: "Chipped or cracked windscreen? There's no form to fill in.",
    /** Each step is a list of parts: plain text, bold text, or a link. */
    steps: [
      [
        { text: "Take your vehicle to our partners, " },
        { text: "Smith & Smith", href: "https://www.smithandsmith.co.nz/providentinsurance" },
        { text: " or " },
        { text: "Novus Glass", href: "https://novusbooking.co.nz/" },
        { text: ", or you can take it to your dealership if it is " },
        { text: "10 years old or less", strong: true },
        { text: "." },
      ],
      [
        { text: "Ask them to email " },
        { text: "provident@nzcs.org", href: "mailto:provident@nzcs.org", strong: true },
        { text: " with your registration number and the cost." },
      ],
      [{ text: "That's it. We'll take care of the rest." }],
    ] as GlassStepPart[][],
    dealerNote: {
      title: "Vehicle 10 years old or less?",
      body: "Take it to your dealership, where genuine manufacturer (OEM) glass may be approved in accordance with your policy.",
    },
  },
  backLabel: "Back",
  closeLabel: "Close",
  tabs: {
    car: { label: "Car Insurance" },
    mechanical: { label: "Mechanical Breakdown Insurance" },
    credit: { label: "Credit Insurance" },
    gap: { label: "Guaranteed Asset Protection" },
  },
  mechanical: {
    intro: "Engine or component failure, repaired through an Authorised Repairer.",
    email: "claims@providentinsurance.co.nz",
    steps: [
      [
        { text: "Call " },
        { text: PHONE, href: `tel:${PHONE.replace(/\s/g, "")}`, strong: true },
        { text: " or email " },
        { text: "claims@providentinsurance.co.nz", href: "mailto:claims@providentinsurance.co.nz", strong: true },
        { text: "." },
      ],
      [
        { text: "Get your vehicle to the " },
        { text: "Authorised Repairer", strong: true },
        { text: " (towed if unsafe to drive)." },
      ],
      [
        { text: "Tell them you have a " },
        { text: "Provident Mechanical Breakdown", strong: true },
        { text: " policy." },
      ],
    ] as GlassStepPart[][],
    noteTitle: "Important",
    notes: [
      "Repairs must be authorised by us before work starts.",
      "Please keep your service invoices. Repairs are covered only with our authorisation.",
    ],
  },
  credit: {
    intro: "Covers your loan repayments if you're unable to meet them due to an insured event.",
    steps: [
      [
        { text: "Call " },
        { text: PHONE, href: `tel:${PHONE.replace(/\s/g, "")}`, strong: true },
        { text: " or email " },
        { text: "finclaims@providentinsurance.co.nz", href: "mailto:finclaims@providentinsurance.co.nz", strong: true },
        { text: " to request a " },
        { text: "Claim Form", strong: true },
        { text: "." },
      ],
      [
        { text: "Return it within " },
        { text: "14 days", strong: true },
        { text: " via email or post below." },
      ],
    ] as GlassStepPart[][],
    noteTitle: "Note",
    notes: ["We may ask for extra info (e.g. from your employer or doctor). Your authorisation may be needed."],
  },
  gap: {
    intro: "Covers the shortfall between your payout and what's still owing on your loan.",
    steps: [
      [
        { text: "Call " },
        { text: PHONE, href: `tel:${PHONE.replace(/\s/g, "")}`, strong: true },
        { text: " or email " },
        { text: "finclaims@providentinsurance.co.nz", href: "mailto:finclaims@providentinsurance.co.nz", strong: true },
        { text: " to request a " },
        { text: "Claim Form", strong: true },
        { text: "." },
      ],
      [
        { text: "Return it within " },
        { text: "14 days", strong: true },
        { text: " via email or post below." },
      ],
    ] as GlassStepPart[][],
    noteTitle: "Note",
    notes: [
      "We may ask for extra info (e.g. from other insurers). Your authorisation may be needed.",
      "Special Benefits Cover reimburses actual expenses only, with invoices.",
    ],
  },
  financeReturn: {
    title: "Return your completed form within 14 days",
    email: { label: "Email", address: "finclaims@providentinsurance.co.nz" },
    post: { label: "Post", lines: ["Provident Insurance Corporation Limited", "PO Box 33743", "Takapuna 0740, Auckland"] },
  },
};
