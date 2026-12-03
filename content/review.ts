/**
 * Content for the client review page at /review, organised by the proposal's
 * initiatives. Each initiative matches a feature id in lib/variants.ts, and
 * each shot matches a file in public/review named
 * `<shot>-<d|m>-<before|after>.webp`.
 */
import type { FeatureId } from "@/lib/variants";

/** `optional` marks a shot of an optional extra rather than the core change. */
/** `note` explains what to look for in this pair. */
/** `desktopOnly` marks a change phones don't get, so the mobile view says so instead of showing images. `mobileOnly` is the reverse. `onlyNote` replaces the default wording for either. */
/** `afterOnly` marks something new with no equivalent screen today: the before side shows this text instead of an image. */
export type ReviewShot = {
  id: string;
  caption: string;
  note?: string;
  tall?: boolean;
  optional?: boolean;
  desktopOnly?: boolean;
  mobileOnly?: boolean;
  onlyNote?: string;
  afterOnly?: string;
};

/** One page (or quote step) where an initiative shows up. */
export type InitiativePage = {
  id: string;
  label: string;
  path: string;
  /** What to look for on this page. */
  summary: string;
  shots: ReviewShot[];
};

export type Initiative = {
  id: string;
  /** The Pick switch it matches, where it has one. */
  feature?: FeatureId;
  /** Beyond the agreed proposal: shown highlighted, with an "Extra" tag. */
  extra?: true;
  /** Its place in the review, ordered by impact (high first) then effort (low first), such as "Initiative 01". */
  ref: string;
  /** Short label for navigation: the number alone. */
  short: string;
  /** Ratings from the proposal, where it gives them. */
  scores?: { impact: number; effort: number };
  title: string;
  /** The proposal's own recommendation, kept for reference. The page leads with `problem` instead. */
  proposal?: string;
  /** The proposal's wireframe for this initiative, in public/review. */
  wireframe?: { src: string; alt: string };
  /** What's wrong on the live site: the page's lead paragraph. */
  problem: string;
  /** The fix in one short line. */
  solution: string;
  /** A `{ text, optional }` item is an extra beyond what the proposal describes; `sub` lists indented points under an item. */
  change: (string | { text: string; optional?: true; sub?: string[] })[];
  /** A side note shown under "What changes", set apart from the list with an info mark. */
  changeNote?: string;
  /** Why it should help, kept to what lifts conversion or eases use. */
  benefits?: string[];
  /** Questions or approvals needed from Provident. */
  asks?: string[];
  pages: InitiativePage[];
};

export const FIGMA_SITE_URL = "https://www.figma.com/design/BeVuiNJCqEuzWBXuyMLcJi";
export const FIGMA_LIBRARY_URL = "https://www.figma.com/design/XPjkbiazUJDWvh4LRYR7cC";
export const REVIEW_DATE = "16 November 2026";
export const PACKAGE_NAME = "Conversion core";
export const PACKAGE_SUMMARY = {
  name: PACKAGE_NAME,
  scope: "Medium · Initiatives 1 to 5",
  description: "Brand colour vs errors, social proof, button hierarchy, the quote header and progress bar, and the car insurance benefits table.",
  price: "$2,850 + GST",
};

export const initiatives: Initiative[] = [
  {
    id: "benefits-table",
    feature: "benefits-table",
    ref: "Initiative 01",
    short: "01",
    scores: { impact: 4.3, effort: 4.0 },
    title: "Car insurance benefits table",
    wireframe: { src: "/review/wireframe-benefits-table.webp", alt: "Proposal wireframe: a benefits comparison table with grouped rows, ticks and crosses per plan, and the comprehensive column highlighted" },
    proposal:
      "Make the page more scannable and easier to understand. Every tick sits in a single column down the right-hand side. Sections are chunked into meaningful categories, each with an icon. Structure only: no copy changes and no re-approval of wording.",
    problem:
      "The current table lists 19 benefits in one long run, which is harder to take in and adds cognitive load for anyone trying to understand what each cover includes.",
    solution: "Group the benefits into clear, labelled sections so each cover is quick to compare.",
    change: [
      {
        text: "Benefits are grouped under five headings with icons:",
        sub: ["Damage & loss", "Damage involving someone else", "Additional benefits", "Because you're with Provident", "Optional extras"],
      },
      "Clearer column headings and group headings make the benefits easier to scan and digest.",
      "Within each group, benefits are ordered so matching ticks stack neatly down each column.",
      "On mobile (an estimated 50% of traffic), each benefit and its ticks fit on one line, making the table easier to scan and compare at a glance.",
      "Policy documents sit under each cover type as simple links, so they don't compete with the Get a quote call to action.",
    ],
    changeNote: "Apart from the categorisation and ordering changes, no copy or headings have been changed.",
    asks: ["Are you happy with the five group headings and which benefits sit under each?"],
    pages: [
      {
        id: "car",
        label: "Car insurance",
        path: "/products/car-insurance",
        summary: "The 'Compare your cover options' section.",
        shots: [{ id: "car-table", caption: "Compare your cover options", tall: true }],
      },
    ],
  },
  {
    id: "social-proof",
    feature: "social-proof",
    ref: "Initiative 02",
    short: "02",
    scores: { impact: 4.2, effort: 2.0 },
    title: "Social proof on product and home pages",
    wireframe: { src: "/review/wireframe-social-proof.webp", alt: "Proposal wireframe: a review card with star rating below the hero quote box" },
    proposal:
      "Add trust signals (customer reviews with star rating) to the Car Insurance and Home page, below the CTA box.",
    problem:
      "Provident's Google rating is strong, but currently visitors only meet reviews after several screens of scrolling, far below the main call to action.",
    solution: "Show Provident's strong Google rating, and on the home page its reviews, on the first screen, as social proof that builds trust and encourages people to start a quote.",
    change: [
      "A review card is pinned to the foot of the hero, showing Provident's rating: 4.7 stars from over 687 Google reviews.",
      "On the home page, standout reviews fade in turn on a dark box above the rating. The car insurance page shows the rating alone, so that busy page stays focused on the quote.",
      "Clicking the card opens a pop-up with more reviews, a link to all of them on Google, and **Get a quote**.",
      "The testimonials further down each page become a Google reviews section, with real reviews chosen for that page and a link to each on Google.",
    ],
    asks: [
      "The rating and review count are a snapshot from 16 November 2026. Refresh them every three months.",
      "Please approve the reviews chosen for each page and any tidied wording, on the Testimonials page.",
    ],
    pages: [
      {
        id: "home",
        label: "Home page",
        path: "/",
        summary: "Leads with the review that best sums up being looked after, from the first call to a hassle-free claim.",
        shots: [
          { id: "home-hero", caption: "Hero, first screen" },
          { id: "home-reviews", caption: "Customer reviews section, replacing the testimonials", optional: true },
        ],
      },
      {
        id: "car",
        label: "Car insurance",
        path: "/products/car-insurance",
        summary: "The rating alone in the hero. The reviews section further down leads with price and value, since car insurance shoppers compare on price.",
        shots: [
          { id: "car-hero", caption: "Hero, first screen" },
          { id: "car-reviews", caption: "Customer reviews section, replacing the testimonials", optional: true },
        ],
      },
    ],
  },
  {
    id: "progress",
    feature: "progress-steps",
    ref: "Initiative 03",
    short: "03",
    scores: { impact: 3.6, effort: 3.0 },
    title: "Quote header and progress bar",
    wireframe: { src: "/review/wireframe-progress-bar.webp", alt: "Proposal wireframe: the unlabelled progress bar before, and labelled steps (Step 1 of 4: Car, Driver, Cover, Payment) after" },
    proposal:
      "Redesign the progress indicator so overall journey length and current position are explicit (labelled steps, step count or percentage).",
    problem:
      "The current quote shows a single unlabelled red bar and a small step badge. People can't accurately tell how far through they are or what comes next, a common reason people abandon a form part way through.",
    solution: "Rework the progress bar to show live, question-by-question progress in a refined, pared-back design that's easy to glance at without distracting from the task at hand.",
    change: [
      {
        text: "Progress shows the stages up to the price, then adds the steps that follow once the quote is complete:",
        sub: ["Car, Driver and Cover, to the price", "Disclosure and Payment, from the quote complete page"],
      },
      "Each stage's width reflects the questions people actually answer there. Cover, where the choices start filled in, stays short.",
      "The bar fills as each question is answered.",
      "On desktop, once the header scrolls away, a slim copy of the progress bar stays at the top.",
      "The header changes from black to Provident's light grey, which is less dominant and matches the main website, including the updated logo.",
      "The 'Your quote is ready to go' banner is removed, simplifying an already busy quote complete page.",
    ],
    changeNote: "On the quote complete page only, the header is no longer sticky. The Back and Continue footer stays in view instead.",
    pages: [
      {
        id: "car-step",
        label: "Your car step",
        path: "/quote/car",
        summary: "The first step, with Car highlighted and filling as each question is answered.",
        shots: [
          { id: "quote-header", caption: "Header and progress" },
          {
            id: "quote-sticky",
            caption: "Slim progress bar once the header scrolls away",
            note: "Currently, the progress bar scrolls away with the header. In version 2 a slim copy stays at the top on desktop, so progress is always in view.",
            desktopOnly: true,
          },
        ],
      },
      {
        id: "quote-step",
        label: "Quote step",
        path: "/quote/cover",
        summary: "The last step, with Car and Driver complete, and no banner between the progress header and the quote.",
        shots: [{ id: "quote-cover-top", caption: "Header and progress" }],
      },
    ],
  },
  {
    id: "brand-colour",
    feature: "neutral-panels",
    ref: "Initiative 04",
    short: "04",
    scores: { impact: 3.2, effort: 1.0 },
    title: "Distinguish brand colour from errors and warnings",
    wireframe: { src: "/review/wireframe-brand-colour.webp", alt: "Proposal wireframe: a red warning panel before, and a neutral panel after" },
    proposal:
      "Reserve the brand red for identity and primary CTAs; move warning and exclusion callouts to a neutral treatment.",
    problem:
      "Information panels in the quote use pink backgrounds and red text, the same colours people associate with errors. 'Your quote is ready to go' and the additional excess note both read as warnings, though neither is a problem.",
    solution: "Keep red for actions and real errors, and use neutral grey for information.",
    change: [
      "Light grey panels now highlight key information, such as the found vehicle and notices, while red is kept for actions and real errors.",
      "The 'Your quote is ready to go' banner is removed, as part of Initiative 03.",
      "Red items that could be mistaken for errors or warnings, such as the step badge, are removed, since the new progress header shows where you are.",
    ],
    pages: [
      {
        id: "car-step",
        label: "Your car step",
        path: "/quote/car",
        summary: "The vehicle found from the plate lookup.",
        shots: [
          {
            id: "quote-vehicle",
            caption: "Light grey highlights key information",
            note: "Currently, the found vehicle is plain text that gets lost among visually similar items. In version 2 it sits in a light grey panel, the same treatment used for other key details, so it subtly stands out and confirms the lookup worked.",
          },
        ],
      },
      {
        id: "quote-step",
        label: "Quote step",
        path: "/quote/cover",
        summary: "The additional excess notice under the excess picker, and the top of the quote step.",
        shots: [
          { id: "quote-notice", caption: "Additional excess notice" },
          { id: "quote-cover-top", caption: "Top of the quote step" },
        ],
      },
    ],
  },
  {
    id: "button-hierarchy",
    feature: "button-hierarchy",
    ref: "Initiative 05",
    short: "05",
    scores: { impact: 3.2, effort: 1.5 },
    title: "Button hierarchy",
    wireframe: { src: "/review/wireframe-button-hierarchy.webp", alt: "Proposal wireframe: outline Find my car and Update buttons before, solid dark buttons after" },
    proposal:
      "Introduce a clear secondary button style so important actions (e.g. Find my car, Update excess) visually outrank elements of less importance. Maintain the primary red as the main CTA on each page.",
    problem:
      "Currently, buttons have no clear order of importance, which can confuse people or add cognitive load. Several look disabled when they aren't: 'Find my Car' is a pale outline even when it's ready to press, and 'Update' looks greyed out. Back is a full-width button with the same weight as Next, the primary action.",
    solution: "Give buttons a clear order of importance, with red kept for the main action.",
    change: [
      "A new solid dark secondary style for supporting actions such as 'Find my Car' and 'Update' makes the way forward clearer than the current washed-out buttons.",
      "The main action on each page keeps Provident's primary red, so it's always the most prominent button.",
      "Back is a smaller outlined button instead of a full-width one.",
    ],
    pages: [
      {
        id: "car-step",
        label: "Your car step",
        path: "/quote/car",
        summary: "Find my Car with a plate entered.",
        shots: [
          {
            id: "quote-find-car",
            caption: "Find my Car, with a plate entered",
            note: "Currently, Find my Car is a pale outline and looks disabled. In version 2 it's a solid dark button, ready to press.",
          },
        ],
      },
      {
        id: "quote-step",
        label: "Quote step",
        path: "/quote/cover",
        summary: "The car value Update button, and Back and Next at the foot of the step.",
        shots: [
          {
            id: "quote-update",
            caption: "Car value Update button",
            note: "Currently, Update is washed out until the value changes, so it reads as switched off. In version 2 it's a solid dark secondary button.",
          },
          {
            id: "quote-actions",
            caption: "Back and Next",
            note: "Currently, Back is a full-width button under Next with the same weight. In version 2 Back is a smaller outlined button beside Next, so red stays the one main action.",
          },
        ],
      },
    ],
  },
];

/**
 * Extras beyond the agreed proposal, built into version 2 so Provident can see them working.
 * Impact and effort are Bizbo's own estimates, not the proposal's.
 */
export const extraInitiatives: Initiative[] = [
  {
    id: "rego-finder",
    extra: true,
    ref: "Extra 06",
    short: "06",
    scores: { impact: 4.4, effort: 3.5 },
    title: "Rego finder launch",
    wireframe: { src: "/review/wireframe-rego-finder.webp", alt: "Wireframe: the red panel with a dark number plate reading ABC123 beside a white Get my quote button" },
    problem:
      "Today the car insurance page offers a 'Get a car insurance quote' button, and the quote itself only starts on the next page. People are asked to commit before they've done anything useful.",
    solution: "Start the quote on the page: type the rego into a number plate, confirm the car, and go.",
    change: [
      "The red panel asks for the rego straight away, a quick first step any customer can complete.",
      "On desktop the cursor is already in the plate, so people can simply start typing.",
      "**Get my quote** finds the car and shows it in a pop-up with one clear button, **Confirm and proceed**.",
      "If the plate matches more than one car, the pop-up lists them to pick from. If it matches none, it says so and offers **Enter make and model**.",
      "**Enter make and model** under the plate opens the same pop-up on the car's details, keeping the red panel simple.",
      "The quote form opens with the car already confirmed, as a one-line summary.",
      {
        text: "A new headline and subheading in the red panel. Currently the panel reads 'Car insurance for Kiwi drivers'. **Car insurance** becomes a small label above the headline.",
        sub: [
          "Headline: **Helping 250,000+ Kiwi Drivers Get Sorted**.",
          "Alternative still under review: **250,000+ Kiwi drivers helped, and counting**. Ship the first unless told otherwise.",
          "Subheading: **100% NZ owned, with a friendly local team who'll help you from quote to claim.**",
          "In the review build, clicking the headline swaps between the two options. That is a review aid only: don't build it for production.",
        ],
      },
      "The **Get my quote** button is plain text, with no arrow, so the plate and the words carry it. **Confirm and proceed** in the pop-up keeps its arrow.",
    ],
    benefits: [
      "Typing a plate feels like a small step rather than a form, which lowers the barrier to starting a quote.",
      "A familiar number plate shape makes the one action on the page obvious.",
      "Arriving at the form with the car done and progress already made encourages people to carry on.",
      "Expect more quote starts from the car insurance page. Measure quote starts and completions before and after launch.",
    ],
    pages: [
      {
        id: "car",
        label: "Car insurance",
        path: "/products/car-insurance",
        summary: "The red panel, and the pop-up that confirms the car.",
        shots: [
          {
            id: "rego-hero",
            caption: "Hero, first screen",
            note: "New headline: 'Helping 250,000+ Kiwi Drivers Get Sorted', with 'Car insurance' as a small label above it. Currently the headline is 'Car insurance for Kiwi drivers'. The Get my quote button has no arrow.",
          },
          {
            id: "rego-modal",
            caption: "Confirming the car",
            afterOnly: "Nothing equivalent today. The button goes straight to the quote form, where the rego is asked for.",
          },
        ],
      },
      {
        id: "car-step",
        label: "Your car step",
        path: "/quote/car",
        summary: "The quote form's first step, once the car is found.",
        shots: [
          {
            id: "rego-quote",
            caption: "The car step, with the car found",
            note: "Currently, the rego is typed and looked up here, on the form. In version 2 the car arrives confirmed, as a summary with Change, so the next question is the first thing people see.",
          },
        ],
      },
    ],
  },
  {
    id: "navigation",
    extra: true,
    ref: "Extra 07",
    short: "07",
    scores: { impact: 3.8, effort: 4.0 },
    title: "Navigation refinement",
    wireframe: { src: "/review/wireframe-navigation.webp", alt: "Wireframe: a header with Our Insurance, For dealers, About, Help and the phone number, a Claims button and a red Get a quote button, a Help menu open, and a footer with grouped links" },
    problem:
      "Provident is shifting to selling direct to drivers, but the live navigation is still set up for the dealer business it grew from. It leads with Products, Partners and Dealer login, car insurance sits inside Products, and there's no way to start a quote from the header.",
    solution: "Put the direct customer first: car insurance and a quote up front, claims and help one click away, and everything else grouped so it's quick to find.",
    change: [
      "**Our Insurance** comes first, with **Car insurance** at the top and every other product below it.",
      "A primary **Get a quote** button is always in the header.",
      {
        text: "**Get a quote** opens a **Get a quote** pop-up rather than going straight to the quote form. The home page hero button opens the same pop-up.",
        sub: [
          "Two tabs: **Car insurance**, selected when it opens, and **Other insurance**.",
          "**Car insurance** holds the rego finder from Extra 06: the number plate, **Search**, and **Enter make and model**. Finding the car then confirms it in the pop-up and goes on to the quote form, as on the car insurance page.",
          "**Other insurance** lists Mechanical Breakdown, CreditCare and GAP, each with its short description and **Find out more**, linking to its product page.",
          "Build it after Extra 06, since it reuses the rego finder and its confirm step.",
        ],
      },
      "**Claims** is its own button, with **Make a claim** and **How claims work**.",
      "The online claim form, today buried among the FAQs on the Claims page, opens straight from the header.",
      "**Help** and **About** bring back every company page from the live menu, clearly grouped.",
      "**For dealers** holds **Dealer login**: lower in the hierarchy, still easy to find.",
      "The phone number sits in the header on wide screens.",
      "The footer lists every link from the old navigation, so nothing is lost.",
      "In every header menu (Our Insurance, About, For dealers, Help and Claims), each item's title is bold charcoal, the brand dark grey #4a4b4c (the dark-grey token), with its description in regular weight below. Red is kept for buttons and the brand, so the menus read as calm lists.",
    ],
    benefits: [
      "A quote is one click away from every page, always in the same place.",
      "Grouping by task (buy, claim, get help) means fewer links to scan before finding the right one.",
      "Dealers still find everything they use, without it crowding the direct customer journey.",
    ],
    asks: ["Are you happy for the dealer products to sit under For dealers rather than in the main menu?"],
    pages: [
      {
        id: "home",
        label: "Every page",
        path: "/",
        summary: "The header, the phone menu and the footer, shown on the home page.",
        shots: [
          { id: "nav-header", caption: "Header" },
          {
            id: "nav-quote",
            caption: "Get a quote pop-up",
            afterOnly: "Nothing equivalent today. There's no quote button in the header, and the home page button goes straight to the quote form.",
          },
          {
            id: "nav-dropdown",
            caption: "Header menus, Our Insurance open",
            note: "Currently, Products opens a dark grey list of names. In version 2 each menu is a white panel: every item has a bold charcoal title (#4a4b4c, the dark-grey token) with a short description below. About, For dealers, Help and Claims open the same way.",
            desktopOnly: true,
            onlyNote: "On phones the same items sit in the menu. Switch to Desktop to compare the header menus.",
          },
          { id: "nav-menu", caption: "Phone menu", mobileOnly: true, onlyNote: "On desktop the same groups open as menus from the header. Switch to Mobile to compare the phone menu." },
          { id: "nav-footer", caption: "Footer", tall: true },
        ],
      },
    ],
  },
  {
    id: "claims-modal",
    extra: true,
    ref: "Extra 08",
    short: "08",
    scores: { impact: 3.4, effort: 2.0 },
    title: "Claims modal",
    wireframe: { src: "/review/wireframe-claims-modal.webp", alt: "Wireframe: the Claims button in the header opens a pop-up with Lodge online, Windscreen or glass and a phone link" },
    problem:
      "To claim today, people open the Claims page, which covers every type of cover on one long page. The online form and the windscreen steps sit well down it, and what to have ready isn't listed in one place.",
    solution: "Open a short claims pop-up from the header, on any page, that goes straight to the right self-service route.",
    change: [
      "**Claims** in the header opens a **Making a claim** pop-up from any page, through **Make a claim**. On phones it sits in the menu, under Claims.",
      {
        text: "Four icon tabs across the top, one for each type of cover, so people pick what they're claiming on before anything else. **Car Insurance** is selected when it opens.",
        sub: [
          "**Car Insurance** (car icon)",
          "**Mechanical Breakdown Insurance** (wrench icon)",
          "**Credit Insurance** (umbrella icon)",
          "**Guaranteed Asset Protection** (shield icon)",
          "Each tab is a light grey card with a charcoal icon and label. The selected tab turns white, with a red border, red icon and red label.",
        ],
      },
      "**Car Insurance** offers three routes, in order: **Lodge your claim online**, **Windscreen or glass only**, or call.",
      "**Lodge your claim online** lists what to have ready, then **Continue to the claim form**, which opens the current online form in a new tab.",
      "**Windscreen or glass only** shows the three-step glass process, with no form to fill in.",
      "**Mechanical Breakdown Insurance** shows its three steps (call or email, get the car to an Authorised Repairer, mention the policy) and the note that repairs must be authorised first.",
      "**Credit Insurance** and **Guaranteed Asset Protection** show how to request the claim form, the 14 days to return it, and where to email or post it.",
      "The phone number is on every screen for anyone who'd rather talk.",
    ],
    benefits: [
      "Fewer clicks and no scrolling to reach the claim form or the glass process.",
      "Knowing what to have ready before starting means fewer abandoned forms and fewer follow-up calls.",
      "Steering simple glass claims to self-service frees the phone line for people who need it.",
    ],
    asks: [
      "The glass steps follow the live Claims page: your dealership if the car is 10 years old or less. Please confirm that's still right.",
    ],
    pages: [
      {
        id: "home",
        label: "Every page",
        path: "/",
        summary: "The Claims button in the header, and the pop-up it opens.",
        shots: [
          { id: "claims-menu", caption: "Claims in the header", desktopOnly: true, onlyNote: "On phones, Make a claim and How claims work sit in the menu, under Claims." },
          {
            id: "claims-modal",
            caption: "Make a claim",
            tall: true,
            note: "Currently, Claims opens a long page covering every type of cover. In version 2, Make a claim opens a pop-up with a tab for each type of cover, and the three routes for car claims.",
          },
          {
            id: "claims-mechanical",
            caption: "Mechanical Breakdown Insurance tab",
            afterOnly: "Today the mechanical breakdown steps are part way down the same long Claims page.",
          },
          {
            id: "claims-ready",
            caption: "Lodge online: what to have ready",
            afterOnly: "Today the online form is linked from part way down the Claims page, with only the licence photos mentioned beforehand.",
          },
        ],
      },
    ],
  },
];

/** The proposal's initiatives, then the extras, in review order. */
export const allInitiatives: Initiative[] = [...initiatives, ...extraInitiatives];

/* ------------------------------------------------------------------ */
/* Testimonials                                                         */
/* ------------------------------------------------------------------ */

export type ReviewNote = {
  /** Text exactly as posted on Google, for comparison with what the site shows. */
  original: string;
  /** Name as it appears on Google. */
  googleName: string;
  why: string;
  flags?: string[];
};

/** Keyed by the author name the site shows (content/google-reviews.ts). */
export const reviewNotes: Record<string, ReviewNote> = {
  Dhanukaweerapura: {
    googleName: "d h a n u k a w e e r a p u r a",
    original:
      "Thank you Provident Insurance! From the first call I felt well looked after. The staff are so friendly and explain everything clearly. It’s nice to deal with a NZ insurer that actually cares and picks up the phone responded fast and covered everything without hassle. Saved me a lot of money and stress. Would definitely recommend!",
    why: "The best single review for the home page. It covers every brand promise in one go: looked after from the first call, friendly people, clear explanations, a New Zealand insurer that picks up the phone, a hassle-free claim and money saved. Provident's own reply ties it to 'Driven by Care'.",
  },
  "Zarina M.": {
    googleName: "Zarina Mahomed",
    original:
      "I've been with Provident Insurance for more than 20 years and receive top notch service. The staff are knowledgeable, helpful, patient and supportive when it comes to making a claim. I will continue to insure all my new vehicles with Provident Insurance.",
    why: "Twenty years of loyalty is the strongest trust signal in the whole set, and 'I will continue to insure all my new vehicles' is a reason to choose Provident, not just a happy claim.",
  },
  "Maringi M.": {
    googleName: "Maringi Morunga",
    original:
      "10 out of 10 service team. Customer service was amazing and patient. Made it feel like I was talking to a friend who understood my situation.",
    why: "Short, warm and human. 'Talking to a friend who understood my situation' is the emotional side of the care message, and it reads in a few seconds.",
  },
  "Liz K.": {
    googleName: "Liz Kerapa",
    original:
      "Fast, friendly and efficient support on my claim. Follow up with my mechanic and Provident Insurance was seamless and stress free for all of us involved. Thanks Provident!",
    why: "The newest of the strong reviews, short enough for a carousel, and it shows Provident working directly with the customer's mechanic.",
  },
  "Connor B.": {
    googleName: "Connor Brady",
    original:
      "We had an excellent experience with Provident. Simple things like answering the phone and talking straightaway to a real person in NZ who knows about your claim was invaluable. My vehicle had to have a significant amount work done under the warranty we purchased with it. There was no argument they just talked to our garage and gave the OK quickly. I would highly recommend them.",
    why: "'A real person in NZ who knows about your claim' is the clearest statement of what sets Provident apart from big call-centre insurers.",
  },
  "Cathy W.": {
    googleName: "Cathy White",
    original:
      "Competitive rates - best one we could find, and excellent service. Provident made it so easy and turn-around was so quick.",
    why: "The only recent review that says Provident beat the alternatives on price ('best one we could find') while also praising service. It leads the car insurance page because shoppers there compare on price.",
  },
  "Tui D.": {
    googleName: "Tui D",
    original:
      "Buying Provident Insurance was fast and easy. I feel they provide great value for money for car insurance and highly recommend them.",
    why: "About buying rather than claiming, so it supports the 'get a quote' step, and it names car insurance specifically.",
  },
  "Allan M.": {
    googleName: "Allan Morgan",
    original:
      "Provident Insurance were very quick in approving my claim and arranging the repairs. Their selection of the Panel Beater’s was first class.",
    why: "Speaks to the accident claim journey (approval plus panel beater), the car insurance version of the mechanic story.",
  },
  "Sharyn G.": {
    googleName: "Sharyn Gosnell",
    original:
      "Super easy. I was really impressed by the speed and efficiency of putting the claim for a cracked windscreen. No stress and helpful customer service",
    why: "Windscreen claims are the most common small claim (Google groups nine 'windscreen claim' reviews). It supports the excess-free glass cover option.",
  },
  "Andrew F.": {
    googleName: "Andrewmarine Fletcher",
    original:
      "My experience with Provident insurance was excellent.I took out mechanical insurance when I purchased a 2nd hand car through a dealer.when a transmission issue came up a simple phone call had me reassured that everything would be taken care of,and it was.From excellent customer service advise and communication it was a good experience. Thanks Provident,highly reccomend.",
    why: "The ideal mechanical breakdown story: bought second hand through a dealer, transmission failed, one phone call, 'taken care of, and it was'. It mirrors how most customers buy this cover.",
  },
  "Deidre R.": {
    googleName: "Deidre Rutherford",
    original:
      "I cannot thank Provident enough, another claim on my mechanical insurance handled with efficiency, speed and hassle free. I have been using Provident for over 10 years and each time I have been thoroughly impressed with the service. Great work Team.",
    why: "Repeat claims over ten years show the cover keeps paying out, not just once.",
  },
  "Shayne A.": {
    googleName: "Shayne Archer",
    original:
      "Provident have been amazing. The process for my claims with the workshop and the dealer was as smooth as you could ask for. If you are buying a used car, their mechanical breakdown insurance is a no brainer. the coverage is generous and excess manageable.",
    why: "Practically a headline for the page: 'If you are buying a used car, their mechanical breakdown insurance is a no-brainer.' It also speaks to coverage and excess, the two things buyers compare.",
    flags: ["Posted a year ago, so it should be the first to rotate out when a newer equivalent appears."],
  },
  "Nick A.": {
    googleName: "Nick Alcock",
    original:
      "This is my 3rd claim with this car, and every time has been quickly approved and paid. It is organised directly by my mechanic and i don't have to lift a finger. Highly recommend",
    why: "'Don't have to lift a finger' sells the mechanic-led claim process, and three approved claims on one car is strong proof.",
  },
  "Tanya J.": {
    googleName: "Tanya jenkins",
    original:
      "Wow, that was just so easy to make a claim. Super helpful staff when I phoned them. Had everything sorted in 48 hours. Many thanks. Highly recommend anyone buying a car to get this insurance!",
    why: "Ends with a direct recommendation to car buyers, the exact audience for this cover. 'Sorted in 48 hours' is a speed claim from a customer rather than from Provident.",
  },
  "Jase T.": {
    googleName: "Jase Te Patu",
    original:
      "Huge shoutout to Provident Insurance for being there when I needed them most. Within an hour of my car breaking down, they had everything under control - tow truck, repair shop, and eventually a loan car when repairs took longer than expected. Facing a $3,000 repair bill is a nightmare, but Provident handled it all without question. Their staff are super kind and professional. If you're looking for insurance that actually delivers on its promises, this is it!",
    why: "The most vivid breakdown story: within an hour, tow truck, repairer and loan car, and a $3,000 bill handled.",
    flags: [
      "Only use this where towing and a loan car are part of the cover being sold, otherwise it implies benefits the reader may not get (Fair Trading Act).",
    ],
  },
  "Vanessa P.": {
    googleName: "vanessa parker",
    original: "Provident insurance is amazing. Within the hour of the claim it had been approved! Thank you!",
    why: "The fastest, punchiest claims proof in the set. Very short, so it suits a highlight.",
  },
  "Yasmin H.": {
    googleName: "Yasmin Howell",
    original:
      "Antonio was a pleasure to speak to on the phone, reassured me that the process for a claim on my mechanical insurance was as simple as was mentioned and he was right - smooth, successful, experience!",
    why: "Names a real staff member, which makes 'real people answer the phone' believable.",
    flags: ["Please confirm Antonio is still on the team before this goes live."],
  },
  "Brenden F.": {
    googleName: "brenden fouse",
    original:
      "I’ve been using Provident for the last seven years. Both for mechanical cover on my own vehicle and through my business. Their professionalism and genuine care set them apart. The team goes beyond just looking out for you as a business They truly support you on a personal level as well. Their service has always been outstanding, and I highly recommend Provident to anyone looking for reliable and customer-focused protection!",
    why: "Covers both personal and business customers and uses the word 'care', which matches 'Driven by Care'.",
  },
};

/** Why each page's list is ordered the way it is. */
export const reviewOrder: Record<string, string> = {
  home: "Being looked after first, then proof that claims are easy.",
  car: "Price and buying first, since car insurance shoppers compare on price, then accident and windscreen claims, then general service.",
  mechanical: "Second-hand car buyers worried about a big repair bill: dealer purchase, breakdown, and claims handled through the mechanic.",
  claims: "Speed and simplicity of claiming, then being treated as a person.",
  about: "What sets Provident apart: real people in New Zealand, genuine care and long-term loyalty.",
};

export const reviewCarSharedNote =
  "Also used on the home page. Here it rounds out the carousel with general service proof.";

/**
 * Reading order for Back and Next: the initiatives, with the testimonials
 * straight after Social proof (they belong to it), then Provident feedback.
 */
export const REVIEW_SEQUENCE: { href: string; label: string }[] = [
  ...allInitiatives.flatMap((initiative) => {
    const step = { href: `/review/${initiative.id}`, label: `${initiative.short} ${initiative.title}` };
    return initiative.id === "social-proof" ? [step, { href: "/review/testimonials", label: "Testimonial review" }] : [step];
  }),
  { href: "/review/feedback", label: "Provident feedback" },
];

export function neighbours(href: string) {
  const index = REVIEW_SEQUENCE.findIndex((step) => step.href === href);
  return {
    previous: index > 0 ? REVIEW_SEQUENCE[index - 1] : { href: "/review", label: "the overview" },
    next: index >= 0 ? REVIEW_SEQUENCE[index + 1] : undefined,
  };
}
