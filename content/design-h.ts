import { homeProducts } from "@/content/home";
import { aboutLinks, DEALER_LOGIN_URL, helpLinks, PHONE, productLinks, siteHref } from "@/content/site";

/** Copy for design H. New copy, not on the live site, except the product blurbs. */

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
  /**
   * Stand-ins for the live lookup's other answers, as on the live quote app. For demos, the first
   * letter of the plate picks the answer: D gives two matches to choose from, N gives no match,
   * anything else an exact match (see lookupRego).
   */
  duplicate: {
    found: "2019 Ford",
    prompt: "We've found more than one matching record. Please select the correct model:",
    options: [
      "Ranger XL Wellside Dbl Cab Ute 4dr Auto 6sp 4x4 2.2DT MY19",
      "Ranger XL Wellside Dbl Cab Ute 4dr Auto 6sp 4x4 2.2DT MY19.75",
    ],
    foundLabel: "Found:",
  },
  noResult: {
    body: "Check the plate and search again, or enter your car's details instead.",
  },
  /** When the live lookup can't be reached. For demos, any plate with an S in it (such as SSS123) shows this. */
  lookupDown: {
    title: "Our rego lookup isn't available right now",
    body: "It's nothing you've done. You can still carry on with your quote.",
    prompt: "Please confirm your car's make and model",
    retryLink: "Try your rego again",
  },
  /** When the whole quote system is down. For demos, any plate with an X in it (such as XXX123) shows this. */
  outage: {
    title: "Online quotes aren't available right now",
    body: "Sorry, our system is down at the moment, so we can't give you a quote online. Please come back and try again a little later, or give us a call.",
    callLabel: "Call us on",
    retryLink: "Try again",
  },
};

/** The pop-up's title at each stage of finding the car. */
export const regoStageTitles = {
  exact: "Is this your car?",
  duplicate: "Which one is your car?",
  none: "We couldn't find that rego",
  down: "Confirm your make and model",
  outage: "Please come back later",
  manual: "Enter your car's details",
};

/** The home page hero's button, in every version but Before (live says "Get a car insurance quote"). */
export const homeHeroCta = "Get a Car Insurance quote";

/** Design H's home hero headline and subheading. New copy; Before keeps live's wording. */
export const homeHeroCopy = {
  title: "Car insurance, driven by care.",
  subtitle: "Fair pricing, no-surprises claims and local support.",
};

export const quoteDialog = {
  title: "Get a quote",
  buttonLabel: "Get a quote",
  carTab: "Car insurance",
  otherTab: "More insurance",
  otherIntro: "Looking to protect something else? Find out more about our other cover.",
  moreLabel: "Find out more",
  closeLabel: "Close",
  /** Everything except car insurance, with the live site's own blurbs. */
  otherProducts: homeProducts.slice(1),
};

/**
 * Design H's car page hero. Facts from live: "100% NZ owned and driven" (About,
 * Our company) and "more than 250,000 Kiwi drivers" (Why choose us card).
 */
export const carHeroCopy = {
  /** The page's h1, as a small eyebrow above the headline. */
  eyebrow: "Car insurance",
  title: "Helping 250,000+ Kiwi Drivers Get Sorted",
  /** Michael's options for review: click the headline to cycle through them. */
  titles: [
    "Helping 250,000+ Kiwi Drivers Get Sorted",
    "250,000+ Kiwi drivers helped, and counting",
  ],
  subtitle: "100% NZ owned, with a friendly local team who'll help you from quote to claim.",
};

/**
 * The navigation. New copy, not on the live site. Product lines are
 * drawn from the live product cards; CreditCare's is assumed, as live doesn't
 * say what it covers in one line.
 */
export const navH = {
  car: { label: "Car insurance", href: siteHref("/products/car-insurance") },
  /** Every product, car insurance first, written for the customer buying it. */
  insurance: {
    label: "Our Insurance",
    items: [
      { label: "Car insurance", description: "Comprehensive, third party fire and theft, or third party only.", href: siteHref("/products/car-insurance") },
      {
        label: "Mechanical Breakdown Insurance",
        description: "Cover for sudden mechanical or electrical failure.",
        href: siteHref("/products/mechanical-breakdown-insurance"),
      },
      {
        label: "CreditCare Insurance",
        description: "Help keeping up loan repayments if life takes an unexpected turn.",
        href: siteHref("/products/credit-contract-indemnity"),
      },
      {
        label: "GAP insurance",
        description: "Covers the gap between a write-off payout and what you still owe.",
        href: siteHref("/products/guaranteed-asset-protection-gapcover"),
      },
    ],
  },
  help: {
    label: "Help",
    items: [
      { label: "FAQs", description: "Quick answers about cover, excess and claims.", href: "/products/car-insurance#faqs" },
      { label: "Contact us", description: `Call ${PHONE} or send us a message.`, href: siteHref("/help-and-support/contact") },
      { label: "Extra support", description: "If you need things done differently, or a little more help.", href: siteHref("/help-and-support/vulnerable-customer-support") },
      { label: "Complaints", description: "How to raise a concern with us.", href: siteHref("/help-and-support/complaints") },
    ],
  },
  /** Every About page from the live menu, in two groups. */
  about: {
    label: "About",
    groups: [
      {
        title: "Who we are",
        items: [
          { label: "Why choose us", description: "What makes Provident different.", href: siteHref("/about/why-us") },
          { label: "Our company", description: "100% NZ owned.", href: siteHref("/about/our-company") },
          { label: "Meet our team", description: "The people behind Provident.", href: siteHref("/about/meet-our-team") },
          { label: "ESG mission", description: "Our environmental, social and governance commitments.", href: siteHref("/about/esg-mission") },
        ],
      },
      {
        title: "Our standards",
        items: [
          { label: "Financial strength", description: "Our independent financial strength rating.", href: siteHref("/about/our-rating") },
          { label: "Fair Conduct Programme", description: "How we make sure customers are treated fairly.", href: siteHref("/about/fair-conduct-programme") },
          { label: "Professional memberships", description: "The industry bodies we belong to.", href: siteHref("/about/professional-memberships") },
          { label: "Privacy statement", description: "How we collect, use and protect your information.", href: siteHref("/privacy-statement") },
          { label: "Training & Support", description: "Training and support for your team.", href: siteHref("/about/training-and-support") },
        ],
      },
    ],
  },
  /** Dealer tools. The cover dealers sell sits under Our Insurance. */
  dealers: {
    label: "For dealers",
    items: [
      { label: "Dealer login", description: "Sign in to the Provident dealer portal.", href: DEALER_LOGIN_URL, external: true },
    ],
  },
  /** Design H, phone menu: Get a quote, at the top of Our Insurance. */
  mobileQuote: { label: "Get a quote", description: "Start with your rego. Takes around 2 minutes." },
  /** Design H: the Claims button's menu. */
  claimsMenu: {
    label: "Claims",
    info: {
      label: "How claims work",
      description: "What to expect, and who'll look after your claim.",
      href: siteHref("/claims"),
    },
  },
  quoteLabel: "Get a quote",
  menuLabel: "Menu",
  utility: {
    partners: { label: "For dealers and partners", href: siteHref("/partners") },
    dealerLogin: { label: "Dealer login", href: DEALER_LOGIN_URL },
    phone: PHONE,
    phoneHref: `tel:${PHONE.replace(/\s/g, "")}`,
  },
};

/** The footer: every link the live header had, plus the new navigation's own. */
/** The live About menu's Training & Support page, shown under Partners in design H. */
const TRAINING = aboutLinks.find((item) => item.label === "Training & Support")!;

export const footerH = {
  phone: PHONE,
  phoneHref: `tel:${PHONE.replace(/\s/g, "")}`,
  columns: [
    {
      title: "Cover",
      links: [...productLinks, { label: "All products", href: siteHref("/products") }],
    },
    {
      title: "Claims",
      links: [
        { label: "Make a claim", href: siteHref("/claims") },
        { label: "Lodge a claim online", href: "https://www.providentinsurance.co.nz/claim-policy" },
      ],
    },
    {
      title: "Help",
      links: [{ label: "FAQs", href: "/products/car-insurance#faqs" }, ...helpLinks],
    },
    // Training & Support is dealer training, so it sits under Partners rather than About.
    { title: "About", links: aboutLinks.filter((item) => item.label !== TRAINING.label) },
    {
      title: "Partners",
      links: [
        { label: "For dealers and partners", href: siteHref("/partners") },
        { label: "Dealer login", href: DEALER_LOGIN_URL },
        TRAINING,
      ],
    },
  ],
};
