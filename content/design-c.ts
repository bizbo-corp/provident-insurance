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
    /** Each step is a list of parts: plain text, bold text, or a link that opens in a new tab. */
    steps: [
      [
        { text: "Take your car to your preferred glass repairer, such as " },
        { text: "Smith & Smith", href: "https://www.smithandsmith.co.nz" },
        { text: " or " },
        { text: "Novus Glass", href: "https://www.novus.co.nz" },
        { text: "." },
      ],
      [
        { text: "Ask them to email " },
        { text: "provident@nzcs.org", strong: true },
        { text: " with your registration number and the repair cost." },
      ],
      [{ text: "That's it. We'll take care of the rest." }],
    ] as GlassStepPart[][],
    dealerNote: {
      title: "Car less than 3 years old?",
      body: "We recommend the original dealer, so genuine manufacturer (OEM) glass is fitted if the windscreen needs replacing.",
    },
  },
  backLabel: "Back",
  closeLabel: "Close",
  /** Tabs, as in the quote pop-up: car claims go to NZ Claims Services, the rest to Provident Claims. */
  carTab: "Car insurance",
  otherTab: "Other insurance",
  /**
   * Mechanical breakdown, CreditCare and GAP claims, from the live Claims page
   * (providentinsurance.co.nz/claims), shortened. The lodging line is kept word for word.
   */
  other: {
    intro: "Mechanical Breakdown, CreditCare and GAP claims are handled by Provident Claims, starting with a call.",
    callTitle: "Provident Claims",
    mechanical: {
      buttonLabel: "Mechanical breakdown",
      title: "Mechanical breakdown claims",
      steps: [
        [{ text: "Call Provident Claims on " }, { text: PHONE, strong: true }, { text: " with the details. We'll give you your nearest Authorised Repair Facility." }],
        [{ text: "Get your car there. If it isn't safe to drive, we'll talk through how to get it towed." }],
        [{ text: "Tell the repairer you have a Provident Mechanical Breakdown Insurance policy. They'll contact us to agree the repair before starting." }],
      ] as GlassStepPart[][],
      noteTitle: "Before any work starts",
      notes: [
        "Repairs aren't covered unless we've authorised them first.",
        "If the fault isn't clear, only you can authorise the repairer to take parts apart to find it.",
        "We may ask for copies of your service invoices.",
      ],
    },
    finance: {
      buttonLabel: "CreditCare or GAP",
      title: "CreditCare and GAP claims",
      lodge: "Contact Provident Claims on 0800 676 864, to lodge a claim and request a Claim Form.",
      returnTitle: "Return your completed form within 14 days",
      email: { label: "Email it", address: "finclaims@providentinsurance.co.nz" },
      post: { label: "Post it", lines: ["Provident Insurance Corporation Limited", "PO Box 33 743", "Takapuna 0740, Auckland"] },
      note: "We may ask for your OK to get information from others, such as your finance company or employer. GAP Special Benefits are paid back against your invoices.",
    },
  },
};
