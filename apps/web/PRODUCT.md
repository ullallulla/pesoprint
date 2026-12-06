# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two primary buyer groups shopping side by side:

- **Makers with 3D printers** looking for reliable, test-printed STL/3MF models they can download free (without an account) or purchase and re-download from their account library.
- **Non-printer buyers** ordering finished physical 3D prints made to order in their chosen material and colour, shipped to them across functional parts (desk organisation, cable management, kitchen helpers, ham radio mounts) and everyday objects (planters, wall art, print-in-place toys, puzzles, miniatures).

Secondary evaluator: prospective engineering employers inspecting the live store and codebase as a production-grade portfolio piece.

## Product Purpose

Pesoprint is an online 3D printing shop combining three fulfilment paths on the same catalogue: free digital model downloads, paid digital model files, and physical prints made to order in stocked materials and colours.

Success means a first-time visitor immediately grasps that every model can be inspected in 3D, downloaded for their own printer, or ordered printed and shipped in real stocked filaments—and can complete either path (free download, digital purchase, or configured physical print) with zero friction and clear EU pricing/shipping trust.

## Positioning

A solo-run 3D printing workshop where models are personally designed, test-printed, and printed to order in real, in-stock materials and colour combinations—unlike massive uncurated file repositories (where printability is a gamble) or opaque drop-ship marketplaces (where material and colour stock are disconnected from reality).

## Operating Context

- **Solo fulfilment now, multi-creator-ready data model:** One maker currently runs the shop, prints orders, and ships parcels (S/M/L parcel sizes, EU shipping zones starting with Finland and expanding across the EU); the backend schema is structured so additional creators can be added later.
- **Dual-format product evaluation:** Shoppers evaluate models through product photography, an on-demand interactive 3D preview (`react-three-fiber` + `.glb` decimated previews), physical dimensions/weight specs, license terms, and verified-buyer reviews.
- **Material & colour truth:** Each material lists stocked colours and whether it supports multicolour prints; product pages expose only colour options printable and currently in stock for the chosen material. Pricing is per material (colour does not alter price), VAT-inclusive in EUR.
- **Accounts & commerce:** Free downloads require no account. Buying digital files or physical prints uses Clerk authentication and Stripe Checkout, with EU 14-day withdrawal terms for prints and immediate-delivery consent for digital files.

## Capabilities and Constraints

- **Stack & architecture (fixed):** React Router v8 SSR frontend (`apps/web`), Tailwind CSS v4, shadcn/ui primitives, Clerk auth, `react-three-fiber` + `drei` lazy 3D preview, Hono API (`apps/api`) with Postgres/Drizzle and Cloudflare R2 storage, shared Zod schemas (`packages/shared`). The browser never talks directly to the API; SSR loaders/actions mediate all API traffic.
- **Redesign scope:** Full customer storefront redesign from scratch (`/` home, `/models` catalogue & search/filters, `/categories/:slug`, `/models/:slug` product detail with 3D viewer & print configurator, `/cart`, `/checkout`, `/orders`, `/orders/:id`, `/library`, `/favourites`, `/terms`, `/privacy`, `/404`), keeping `/admin` cohesive and functional.
- **Technical constraints to preserve:** All existing routes, loader/action contracts, API boundaries, progressive enhancement (cart/review/favourite forms work without JS), cookie-consent-gated PostHog analytics, SEO metadata, and Vitest/Playwright testability.
- **Currency & language:** English UI, EUR VAT-inclusive pricing, Finland/EU shipping context.
- **Undecided facts:** Final permanent brand name ("Pesoprint" is currently a working name, kept for this redesign); final launch catalogue beyond the development seed set.

## Brand Commitments

- Keep the name **Pesoprint** for this redesign.
- **Anchor colour & themes:** Commit to warm moss-olive **`#747142`** as the primary brand accent across a dedicated dual **Light + Dark Mode** experience (clean neutral light ground `#FFFFFF` and warm obsidian dark ground `#111210`, with a persistent Light/Dark theme switcher honoring system preference).
- **Standing convention & craft bar:** Follow clean, familiar, clutter-free e-commerce conventions (the category standard executed with precision, zero gimmicks), calibrated to the craft bar of **Prusa / Bambu Lab Store / Printables** without marketplace clutter.
- No prior visual commitments from earlier design experiments are carried over; this is a full visual redesign from scratch.

## Evidence on Hand

- Live working storefront, API, and database schema in the repository (`apps/web`, `apps/api`, `packages/shared`).
- Development seed catalogue (`apps/api/src/db/seed.ts`) with sample categories (Functional parts, Desk organisation, Cable management, Kitchen, Home & decor, Planters, Wall art, Toys & games, Print-in-place, Puzzles, Miniatures, Ham radio), sample products, materials, colour options, and generated STL/GLB box previews (`seed-models.ts`) plus placeholder webp (`seed-placeholder.webp`).
- **Absences not to fabricate:** No real customer testimonials, press mentions, order counts, shipping carrier partnerships, or commercial guarantees beyond what the codebase/legal pages define (EUR VAT-inclusive pricing, EU 14-day return right for physical prints, S/M/L parcel shipping, verified-buyer reviews). Any sample/illustrative catalogue data shown in comps or demos must remain clearly non-fabricated in commercial claims.

## Product Principles

1. **Physical honesty over marketplace hype:** Show real dimensions, filament materials, stocked colours, and 3D geometry clearly rather than hiding behind vague marketing claims.
2. **Dual-path clarity without clutter:** Makers wanting a file and buyers wanting a finished print share the same catalogue; neither path should feel bolted on or bury the other.
3. **Workshop provenance, production craft:** Feel like an authentic solo workshop run with serious care—credible both to EU shoppers paying with Stripe and to engineers inspecting the work.
4. **Progressive, fast, and reliable:** Heavy 3D previews load only on demand; SSR HTML, search, cart, and forms stay fast and resilient across desktop and mobile.

## Accessibility & Inclusion

- Semantic HTML, keyboard-operable configurators (material/colour pickers, 3D viewer fallback/controls, search, cart), clear focus states, and accessible colour contrast—never relying on colour swatches alone without text labels.
- Respect `prefers-reduced-motion` and keep core form actions functional without JavaScript where implemented.
