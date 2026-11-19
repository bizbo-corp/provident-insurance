import { PHONE } from "@/content/site";

/**
 * Copy for design C only. All of this is new copy, not on the live site. Facts come from the car
 * insurance FAQ "How do I lodge a Car Insurance claim?" and the live claim form
 * at /claim-policy, except "quickly and with a human touch", which is assumed.
 */
export const designCHeroCta = "Get a quote";

export const claimInfo = {
  buttonLabel: "Make a claim",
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
    steps: [
      "Take your car to your preferred glass repairer, such as Smith & Smith or Novus Glass.",
      "Ask them to email provident@nzcs.org with your registration number and the repair cost.",
      "That's it. We'll take care of the rest.",
    ],
    dealerNote:
      "Car less than 3 years old? We recommend the original dealer, so genuine manufacturer (OEM) glass is fitted if the windscreen needs replacing.",
  },
  backLabel: "Back",
  closeLabel: "Close",
};
