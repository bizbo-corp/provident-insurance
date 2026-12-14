import { PHONE, siteHref } from "@/content/site";

/**
 * Everything about making a claim, in one place: the "Make a claim" modal and the /claims pages
 * both read from here, so a claim detail is only ever changed once.
 *
 * All of this is new copy, not on the live site. Facts come from the car insurance FAQ
 * "How do I lodge a Car Insurance claim?" and the live claim form at /claim-policy,
 * except "quickly and with a human touch", which is assumed.
 */

/** A line of a numbered step: plain text, bold text, or a link. */
export type GlassStepPart = { text: string; href?: string; strong?: boolean };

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
    buttonLabel: "Windscreen or Glass Claims Only",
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

/** The four insurance types, in tile order. */
export type ClaimType = "car" | "mechanical" | "credit" | "gap";

/**
 * The claims pages: every screen of the modal has its own address, so the business can link a
 * customer straight to it from an email, a policy document or a call.
 */
export const CLAIMS_PATH = "/claims";

/** The Claims FAQs section's anchor, linked from the Claims menu. */
export const CLAIMS_FAQS_ID = "faqs";
export const CLAIMS_FAQS_HREF = `${CLAIMS_PATH}#${CLAIMS_FAQS_ID}`;

export const claimRoutes = {
  /** Each insurance tile is its own page; car is the landing page itself. */
  types: {
    car: CLAIMS_PATH,
    mechanical: `${CLAIMS_PATH}/mechanical-breakdown`,
    credit: `${CLAIMS_PATH}/credit-insurance`,
    gap: `${CLAIMS_PATH}/gap`,
  } satisfies Record<ClaimType, string>,
  online: `${CLAIMS_PATH}/lodge-online`,
  glass: `${CLAIMS_PATH}/windscreen`,
};

/** The URL slug for each tile page under /claims, the reverse of `claimRoutes.types`. */
export const CLAIM_TYPE_SLUGS: Record<string, Exclude<ClaimType, "car">> = {
  "mechanical-breakdown": "mechanical",
  "credit-insurance": "credit",
  gap: "gap",
};

/** Page-only copy. The answers reuse the facts above and the live car insurance FAQ, nothing new. */
export const claimsPage = {
  metaDescription:
    "Make a claim with Provident Insurance: lodge a car claim online, sort a windscreen, or find out how to claim on Mechanical Breakdown, Credit or GAP insurance.",
  /** The page's title; its two sections are claimInfo.title (Making a claim) and help.title. */
  title: "Claims",
  chooseLabel: "What are you claiming on?",
  /** The Claims menu's second item in the Claims page version, in place of How claims work. */
  menuFaqs: {
    label: "Car Insurance Claims FAQs",
    description: "Who handles your claim, what you'll need, and more.",
  },
  backLabel: "Back to making a claim",
  help: {
    title: "Car Insurance Claims FAQs",
    faqs: [
      {
        question: "Who will look after my claim?",
        answer: claimInfo.intro[1],
      },
      {
        question: "What do I need to lodge a car claim online?",
        answer: "Have these to hand: " + claimInfo.checklist.map((item) => item.charAt(0).toLowerCase() + item.slice(1)).join("; ") + ".",
      },
      {
        question: "Can I stop and finish the claim form later?",
        answer: "Yes. The online form saves your progress on this device for 24 hours.",
      },
      {
        question: "My windscreen is chipped or cracked. Do I need to fill in a form?",
        answer: "No, there's no form to fill in. Ask the glass repairer to email provident@nzcs.org with your registration number and the cost.",
        link: { label: claimInfo.glass.title, href: claimRoutes.glass },
      },
      {
        question: "I've had an accident with a Provident customer. Who do I contact?",
        answer: `Call us on ${PHONE}, option 2, or email the NZ Claims Services team at provident@nzcs.org.`,
      },
    ],
    links: [
      { label: "How claims work", description: "What to expect, and who'll look after your claim.", href: siteHref("/claims") },
      { label: "All FAQs", description: "Quick answers about cover, excess and claims.", href: "/products/car-insurance#faqs" },
      { label: "Contact us", description: `Call ${PHONE} or send us a message.`, href: siteHref("/help-and-support/contact") },
    ],
  },
};

/**
 * Hash addresses for the claim modal in After, such as /#claim/mechanical-breakdown, so the modal
 * can be linked to without leaving the page. The slugs match the /claims pages.
 */
export const CLAIM_HASH = "claim";
const lastSegment = (path: string) => path.split("/").pop() ?? "";
export const CLAIM_HASH_SLUGS = {
  tabs: {
    car: "",
    mechanical: lastSegment(claimRoutes.types.mechanical),
    credit: lastSegment(claimRoutes.types.credit),
    gap: lastSegment(claimRoutes.types.gap),
  } satisfies Record<ClaimType, string>,
  online: lastSegment(claimRoutes.online),
  glass: lastSegment(claimRoutes.glass),
};
