# Provident design system

This repo is a local baseline of providentinsurance.co.nz for UX work. These rules keep it faithful to live and easy to change. They are also the source for the future Figma file.

## Golden rules

1. **Match live first.** A baseline page should look like live, flaws included. UX changes happen after, on top of this baseline.
2. **One source for each thing.** Colours and sizes live in `app/globals.css`, words and links in `content/`, markup in `components/`. Pages only compose sections.
3. **No raw values in components.** Use a token. If one is missing, add it to `globals.css` and to the table below. The exception is measured one-offs in the quote shell, such as its 76px header.
4. **Don't change a shared component for one page.** Add a prop or variant.
5. **Reach for what exists.** Check the [component inventory](#components) and `/design-system` first.
6. **Live copy stays verbatim**, including its typos and em dashes. Our own docs and any new copy use British English with no em dashes.

## Two surfaces

Live is two products with separate themes, so tokens are kept apart.

| | Marketing site | Quote app |
| --- | --- | --- |
| Live stack | Laravel, Tailwind 3 | Next.js, MUI |
| Root font size | 16px, 18px from `md` | 16px |
| Primary | `primary` #ED1C24 | `quote-accent` #ED505F |
| Text | `dark-grey` #4A4B4C | `quote-ink` #131214 |
| Shape | Pills, 25px cards | 8px buttons and fields |

`data-surface="quote"` on the quote shell switches off the marketing type scale. Don't mix tokens across surfaces.

## Before and after

"Before" is the live baseline. It must stay identical to the live site. With no choice saved, the site shows "After", the full solution, so the newest version shows first. Never edit baseline markup or copy to make room for a change.

The floating switch reads **Version: Before · Testimonials · Navigation · After**. Testimonials and Navigation only show on the home and car insurance pages; elsewhere it's Before and After. The Version bar and the Reviews control each fold away to their label, remembered on the device.

- **Testimonials** is the live page plus the new reviews: the hero review card and the Google reviews section.
- **Navigation** is the live page plus the new header, footer and mobile menu, and the hero review card. Get a quote goes straight to the quote form here; the quote modal belongs to After.
- **Reviews**, a separate control above the versions, sets the hero review card on the home and car pages in every version but Before. It's pinned to the foot of the hero image. Size: Large is the scrolling white review card, Small the compact dark quote box. Quote box: On shows customer quotes, Off shows the Google rating only, which opens the reviews modal. Each page keeps its own choice while you browse, and a reload resets it. By default the home page shows Small with quotes and the car page the rating alone.
- **After** is everything together: the quote modal and rego finder, the new navigation, the claims menu, the reviews, the dark plate, and every individual change. Its id is `h`.
- **Claim modal links (After only):** the claim modal keeps its place in the address hash, so it can be linked to, refreshed and stepped back through: `#claim` (first screen), `#claim/mechanical-breakdown`, `#claim/credit-insurance`, `#claim/gap`, `#claim/lodge-online` and `#claim/windscreen`, on any page with the new header, such as `/#claim/windscreen`. Opening the modal and each step add a history entry; switching tiles doesn't. The logic is `lib/claim-hash.ts`, and the slugs come from `content/claims.ts`, so they match the `/claims` pages.
- **Claims page** is After with one difference: Claims in the header (desktop and phone menu) is a plain button to the `/claims` page, with no menu, instead of the Claims menu and claim modal. Its id is `claims`; `isAfter()` in `lib/variants.ts` treats it as After everywhere else. Share it with `?v=claims`.
- **The Claims page** (`/claims`) has two sections: Making a claim, laid out like the modal's screens with no card (Windscreen or Glass Claims Only opens a dialog at `/claims/windscreen`), and Car Insurance Claims FAQs (`#faqs`), shown on the car pages only (`/claims`, `/claims/lodge-online`, `/claims/windscreen`). Each tile and step has its own address: `/claims/mechanical-breakdown`, `/claims/credit-insurance`, `/claims/gap`, `/claims/lodge-online` and `/claims/windscreen`. The modal and the page both read `content/claims.ts` and share markup from `components/sections/claim-parts.tsx`, so a claim detail is changed in one place.
- **Individual changes** (mostly in the quote form) are listed in `FEATURES`. There's no switch for them any more, but a `?v=` list still mixes them. Read them with `useFeature(id)` or wrap markup in `<Feature id="...">`.

How it fits together:

- Versions are listed in `DESIGNS` in `lib/variants.ts`, with the pages that have their own layout for each. `featuresFor()` says which individual changes each one switches on.
- Each page's layouts live in `components/designs/<page>/`: `base.tsx` (Before), `testimonials.tsx`, `navigation.tsx` and `h.tsx` (After). The hero follows the Reviews control through its `reviewsFrom` prop; `SiteHeader` and `SiteFooter` swap in `SiteHeaderH` and `SiteFooterH`. After's copy lives in `content/design-h.ts`.
- Share a state with `?v=before`, `?v=nav`, `?v=h`, a version with Reviews options such as `?v=h.home-large-quotes` or `?v=nav.car-small-rating`, or a list such as `?v=social-proof,benefits-table`. The choice is kept in a cookie. Older links still work: `?v=after` and `?v=e` to `g` open After, `?v=c` and `?v=d` open Testimonials small, without and with the quote box.
- Never edit `base.tsx` to suit a version. If a version needs a shared section to look different, give that section a prop.
- When a change is approved, it becomes baseline only once it's on the live site. Remove its switch at that point.
- Tokens listed under "after only" in `globals.css` must not appear in baseline markup.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `primary` | #ED1C24 | CTAs, hero panel, help strip |
| `primary-dark` | #BB000E | Promo banner, icon card titles |
| `dark-grey` | #4A4B4C | Body text, footer, submenus |
| `light-grey` | #F4F2EC | Header, tinted sections |
| `lighter-grey` | #DDD9D7 | Table headers and rules |
| `quote-muted` | #6E7375 | Quote secondary text and icons |
| `quote-track` | #E8EBEB | Progress track, table header tint |
| `quote-info` | #3B7DDD | Optional add-on tick (estimated from a screenshot) |
| `quote-selected` | #DCDDDF | Selected choice, excess stops (estimated from a screenshot) |
| `quote-success` | #2A9D68 | Completed question tick (estimated from a screenshot) |
| `quote-notice`, `quote-notice-ink` | #FDF1EF, #5F2120 | Quote info panels (estimated from a screenshot) |
| `rounded-card` | 25px | Cards |
| `rounded-br-hero` | 4rem | Hero panel corner |
| `shadow-bar-down`, `shadow-bar-up` | | Header and sticky bar |

**Type:** Ubuntu regular, italic and bold only, self-hosted from `public/fonts`. Avoid `font-medium` and `font-semibold`, as those weights don't exist.

**Breakpoints:** Tailwind defaults, set in px because the root font size changes at `md`.

**The rem quirk:** live sets `font-size: 1.125rem` on both `html` and `body`, so from `md` up 1rem is 18px and body text is 20.25px. All rem spacing scales with it. This is deliberately reproduced in `globals.css`.

**Spacing:** sections use `<Section>` for `my-12 md:my-24`, and content sits in `<Container>`.

## Components

| Layer | Where | Rule |
| --- | --- | --- |
| Primitives | `components/ui` | shadcn, restyled to live |
| Layout | `components/layout` | Site chrome and helpers |
| Sections | `components/sections` | Full-width blocks, data passed as props |
| Quote | `components/quote` | Quote surface only |

Primitives: `Button` (`primary`, `outline`, `white`; `default`, `wide`, `small`) and `Accordion`.

Layout: `Container`, `Reveal`, `NavLink`, `RichText`, `SiteHeader`, `SiteFooter`, `StickyCtaBar`.

Sections: `Hero`, `PromoBanner`, `PromoStrip`, `ProductCards`, `IconCardGrid`, `CoverComparison`, `TwoColumnBlock`, `Testimonials`, `GoogleReviews` (after only, feature `google-reviews`; reviews in `content/google-reviews.ts`), `HelpStrip`, `FaqSection`, `ClosedPlans`, `Section`, `SectionIntro`.

Quote: `QuoteShell`, `Question`, `HelpLink`, `QuoteNotice`, `ChoiceGroup`, `QuoteButton`, `QuoteField`, `QuoteSelect`, `QuoteStepActions`, `CoverTierCards`, `CoverTable`, `ExcessPicker`, `AddOnCards`.

## Links

- Use `siteHref()` for site paths. It stays local for rebuilt pages and goes to live for the rest. Rebuilding a page means adding it to `LOCAL_ROUTES`.
- Every quote CTA uses `QUOTE_HREF`.
- PDFs link to live rather than being copied here.

## Adding a page

1. Add copy to `content/`.
2. Compose existing sections in `app/(site)/`.
3. Add the route to `LOCAL_ROUTES`.
4. Compare with live at 375, 768, 1024 and 1440px wide.

## Known differences from live

- Quote CTAs stay in this rebuild rather than opening the live quote app in a new tab.
- The Products label in the live header opens the local car insurance page rather than live's Products page. Its menu items are unchanged.
- Google Tag Manager is left out, and pages are set to `noindex`.
- The broken blank images on the live "closed plans" cards are left out.
- Quote steps were matched to screenshots from the live journey, so spacing there is close rather than measured.
- The rego lookup uses sample answers picked by the plate's first letter: D gives two matches to choose from, N gives no match, anything else an exact match (`lookupRego` in `rego-finder.tsx`). The quote form's own lookup always finds the sample car. The address search doesn't look anything up, and Help and More details links do nothing.
- The Quote step uses sample prices, and they don't change with your selections.
- The Company path, the youngest driver age range, and add-ons for lower cover levels are assumptions.
- Contact details, driver history and checkout are not rebuilt.

## Client review page

`/review` walks the client through every change, page by page, with before and after screenshots and the Google review picks. It sits outside the site layout and hides the variant toggle.

- Words live in `content/review.ts`; the reviews themselves still come from `content/google-reviews.ts`, and the page compares them with the original Google wording.
- Screenshots live in `public/review` as `<shot>-<d|m>-<before|after>.webp`, with sizes in `content/review-shots.ts`. Retake them whenever a change is updated.
- Feedback buttons save to the reviewer's browser only, and the page gathers them into text to copy into an email.

## Preview password

When `SITE_PASSWORD` is set (on Vercel), `proxy.ts` asks for it with the browser's sign-in prompt. Any username works. Site images and fonts stay open because the image optimiser fetches them without the password. Locally it's unset, so nothing is asked.
