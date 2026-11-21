import { aboutLinks, DEALER_LOGIN_URL, helpLinks, PHONE, productLinks, siteHref } from "@/content/site";

/**
 * Design F's navigation. New copy, not on the live site. Product lines are
 * drawn from the live product cards; CreditCare's is assumed, as live doesn't
 * say what it covers in one line.
 */
export const navF = {
  car: { label: "Car insurance", href: siteHref("/products/car-insurance") },
  otherCover: {
    label: "Other cover",
    items: [
      {
        label: "Mechanical Breakdown Insurance",
        description: "Protection against sudden mechanical or electrical failure.",
        href: siteHref("/products/mechanical-breakdown-insurance"),
      },
      {
        label: "CreditCare Insurance",
        description: "Helps keep up your loan repayments if life takes an unexpected turn.",
        href: siteHref("/products/credit-contract-indemnity"),
      },
      {
        label: "GAP insurance",
        description: "Covers the gap between a write-off payout and what you still owe.",
        href: siteHref("/products/guaranteed-asset-protection-gapcover"),
      },
    ],
  },
  claims: { label: "Claims", href: siteHref("/claims") },
  help: {
    label: "Help",
    items: [
      { label: "FAQs", description: "Quick answers about cover, excess and claims.", href: "/products/car-insurance#faqs" },
      { label: "Contact us", description: `Call ${PHONE} or send us a message.`, href: siteHref("/help-and-support/contact") },
      { label: "About us", description: "100% NZ owned.", href: siteHref("/about/our-company") },
      { label: "Complaints", description: "How to raise a concern with us.", href: siteHref("/help-and-support/complaints") },
    ],
  },
  dealers: {
    label: "For dealers",
    items: [
      { label: "Dealer login", description: "Sign in to the Provident dealer portal.", href: DEALER_LOGIN_URL, external: true },
      {
        label: "Mechanical Breakdown Insurance",
        description: "Protect your customers against sudden mechanical or electrical failure.",
        href: siteHref("/products/mechanical-breakdown-insurance"),
      },
      {
        label: "CreditCare Insurance",
        description: "Help your customers keep up loan repayments if life takes an unexpected turn.",
        href: siteHref("/products/credit-contract-indemnity"),
      },
      {
        label: "GAP insurance",
        description: "Cover the gap between a write-off payout and what your customer still owes.",
        href: siteHref("/products/guaranteed-asset-protection-gapcover"),
      },
    ],
  },
  /** Design H, phone menu: the Car insurance section. */
  mobileQuote: { label: "Get a quote", description: "Start with your rego. Takes around 2 minutes." },
  mobileCarPage: { label: "About our car insurance", description: "Cover levels, benefits and FAQs." },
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

/** Design F's footer: every link the live header had, plus F's own. */
export const footerF = {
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
    { title: "About", links: aboutLinks },
    {
      title: "Partners",
      links: [
        { label: "For dealers and partners", href: siteHref("/partners") },
        { label: "Dealer login", href: DEALER_LOGIN_URL },
      ],
    },
  ],
};
