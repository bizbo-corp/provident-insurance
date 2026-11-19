import { PHONE } from "@/content/site";

/**
 * Copy for design C only. Body copy in [square brackets] is new copy that isn't
 * on the live site yet, so the client can spot it. Facts come from the car
 * insurance FAQ "How do I lodge a Car Insurance claim?".
 */
export const designCHeroCta = "Get a quote";

export const claimInfo = {
  buttonLabel: "Make a claim",
  title: "Making a claim",
  intro: [
    "[We handle claims quickly and with a human touch. When you call, you'll speak to a real person here in New Zealand.]",
    "[Your claim is managed for us by NZ Claims Services, a New Zealand owned and operated team who'll look after it from start to finish.]",
  ],
  phone: PHONE,
  phoneHref: `tel:${PHONE.replace(/\s/g, "")}`,
  callLabel: `Call ${PHONE}`,
  callPrompt: "[Prefer to talk to someone?]",
  checklistTitle: "Have these ready",
  checklistIntro: "[Having these to hand makes your claim quicker to assess.]",
  checklist: [
    "[Your policy number]",
    "[Your car's registration number]",
    "[When and where it happened]",
    "[Photos of the damage]",
    "[Photos of the driver's licence, front and back]",
    "[Details of anyone else involved]",
  ],
  formLabel: "Lodge your claim online",
  formContinueLabel: "Continue to the claim form",
  formHref: "https://www.providentinsurance.co.nz/claim-policy",
  glass: {
    buttonLabel: "Windscreen or glass only",
    title: "Windscreen or glass only?",
    body: "[Take your car to your preferred glass repairer and ask them to email provident@nzcs.org with your registration number and the repair cost. We'll take care of the rest.]",
  },
  backLabel: "Back",
  closeLabel: "Close",
};
