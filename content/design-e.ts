import { homeProducts } from "@/content/home";

/** Copy for design E only. New copy, not on the live site, except the product blurbs. */
export const regoFinder = {
  label: "Enter your car's registration number",
  /** Red card: heading says where to start, button says what you get, note says how long. Live says "around two minutes". */
  onRedHeading: "Start with your rego",
  timeNote: "Takes around 2 minutes.",
  onRedNoRegoLabel: "No rego handy?",
  placeholder: "MYREGO",
  findLabel: "Search",
  onRedFindLabel: "Get my quote",
  searchingLabel: "Finding your car",
  hintLabel: "Enter your rego, up to 6 letters and numbers.",
  /** Stands in for the live registration lookup, which we can't call locally. Matches the quote form's sample. */
  sampleVehicle: { title: "2019 Toyota Highlander", detail: "GSU55R GXL Wagon 7st 5dr Spts Auto 8sp 4x4 3.5i" },
  notYoursTitle: "Not your car?",
  searchAgainLabel: "Search again",
  manualLabel: "enter your car's details",
  noRegoLabel: "Don't know?",
  noRegoLink: "Enter make and model",
  manualTitle: "Enter your car's details",
  yearLabel: "Year",
  makeLabel: "Make",
  modelLabel: "Model",
  bodyLabel: "Body type",
  chooseMakeFirst: "Choose a make first",
  placeholders: { year: "2019", make: "Start typing, e.g. Toyota", model: "Start typing, e.g. Corolla", body: "e.g. Hatchback" },
  knowRegoLabel: "Know your rego?",
  knowRegoLink: "Search by rego",
  nextLabel: "Confirm and proceed",
};

export const quoteDialog = {
  title: "Get a quote",
  buttonLabel: "Get a quote",
  carTab: "Car insurance",
  /** Title when arriving from the car page with a rego already found. */
  confirmTitle: "Is this your car?",
  otherTab: "Other insurance",
  otherIntro: "Looking to protect something else? Find out more about our other cover.",
  moreLabel: "Find out more",
  closeLabel: "Close",
  /** Everything except car insurance, with the live site's own blurbs. */
  otherProducts: homeProducts.slice(1),
};

/**
 * Design E's car page hero. Facts from live: "100% NZ owned and driven" (About,
 * Our company) and "more than 250,000 Kiwi drivers" (Why choose us card).
 */
export const carHeroCopy = {
  /** The page's h1, as a small eyebrow above the headline. */
  eyebrow: "Car insurance",
  title: "250,000+ Kiwi drivers helped, and counting",
  subtitle: "We're 100% New Zealand owned, with a friendly local team who'll help you from your quote to your claim.",
};
