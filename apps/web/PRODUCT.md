# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, served equally from the first visit:

- **Makers with a 3D printer** who want model files: free downloads (no account needed) or paid STL/3MF files they keep in their account library and can download again.
- **People without a printer** who want a finished object, printed in a material (and, where the model offers it, a colour) they choose and shipped to them.

The same model is usually available more than one way, so a visitor can switch paths on any product.

## Product Purpose

Pesoprint (working name) is an online shop for 3D printing. Each model can be offered as a free download, a paid digital file, or a physical print. Success means a visitor quickly finds a model, understands which of those options it offers and what each costs, and completes the download, purchase, or print order.

It is also a portfolio piece, so the craft and code quality are part of the product.

## Positioning

A one-person studio, not a marketplace. The owner designs or curates every model and prints and ships the physical orders. One catalogue serves both people who print at home and people who don't. The data model is ready for other creators later, but at launch there is one seller.

## Operating Context

- **Catalogue:** categories, full-text search, sorting, pagination. The catalogue focus is still open (functional parts, home/decor, toys/figures are all possible), so the design must not depend on one niche.
- **Product page:** image gallery, an interactive 3D preview (GLB via react-three-fiber, loaded only when opened; free models only, paid and print-only models have no public 3D view), free download / buy file / order print, and a material and colour picker. The author sets a price per material; colour never changes the price. A colour option can be a single colour or a multicolour mix ("Red / Black"), and colours can be out of stock.
- **Shown on models:** download counts, rating average and count (verified buyers only), favourites (heart).
- **Cart and checkout:** one cart holds digital files and prints (copies per material and colour). Our checkout page shows the summary and VAT and requires sign-in; payment, shipping address and phone are collected on Stripe's hosted Checkout. One parcel per order, priced by the largest parcel size (interim S €2.90, M €4.90, L €9.90).
- **After purchase:** "My orders" shows each order's status (paid → printing → shipped → delivered, with carrier and tracking number); the Library holds owned files to download again; Favourites lists saved models. Confirmation and shipping emails are sent.
- **Legal:** terms of sale (14-day right of withdrawal for prints, explained before payment; buyers of files agree to immediate delivery) and privacy policy pages.
- **Admin** (`/admin`, owner only): order queue, refunds, reviews moderation, categories, materials, products and media upload.
- **Market:** EUR, English UI, prints ship to Finland only for now, the EU later. Finnish may come later.

## Capabilities and Constraints

- Stack: React Router v8 (framework mode, SSR), Tailwind v4, shadcn/ui primitives (Radix), lucide icons, Clerk for sign-in, Stripe Checkout, a Hono API that owns all data.
- Free downloads need no account. Buying anything needs an account.
- Prices, VAT and shipping are always calculated by the server; the UI only displays them.
- Paid files use one of the shop's own licences (Standard Digital File or Commercial Use); the licence doesn't change the price.
- Undecided: final name, business form, file formats offered (STL / 3MF / STEP), carriers, countries beyond Finland, and the catalogue focus.

## Brand Commitments

"Pesoprint" is a working name and may change, so the identity must not depend on it. No logo or typeface has been chosen. **#C05C45** (a brick red) is the anchor colour, chosen by the owner on 2026-12-06. The owner wants the shop calm and light: not industrial, not busy, not heavy blocks of colour.

## Evidence on Hand

None yet: no real model photos, reviews, download counts, customers or press. Seeded sample products use placeholder STL files and previews. Designs use clearly marked placeholder content and must not present invented numbers, testimonials or claims as real.

## Product Principles

1. **Three ways to get every model, made clear at a glance.** Free, file and print are never hidden behind a click or a guess.
2. **The object is the hero.** Photos and the 3D preview lead; the interface supports them.
3. **Honest pricing.** Material, shipping and VAT are visible before payment, with no surprises.
4. **Made by a person.** It should feel like a small studio that prints things itself, not an anonymous marketplace.

## Accessibility & Inclusion

Target WCAG 2.2 AA (an accessibility and Lighthouse pass is part of launch readiness). Colour swatches need text names, not just colour.
