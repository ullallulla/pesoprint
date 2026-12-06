---
name: Pesoprint
description: Clean dual-mode 3D-printing workshop storefront pairing warm architectural stone surfaces with moss-olive accents and transparent dual-path pricing.
colors:
    moss-olive: '#747142'
    moss-olive-hover: '#5e5c35'
    moss-olive-hover-dark: '#646138'
    olive-ink: '#55532f'
    lichen-ink-dark: '#c4bf7e'
    ochre-star: '#c28426'
    amber-star-dark: '#d99d3b'
    brick-destructive: '#b9382c'
    brick-destructive-dark: '#dc5448'
    ground-light: '#ffffff'
    limestone-subtle: '#f8f7f3'
    stone-stage: '#f3f2ec'
    parchment-accent: '#eeede4'
    hairline-light: '#e5e4dc'
    control-stroke-light: '#d9d8ce'
    slate-olive-muted: '#555449'
    charcoal-ink: '#181916'
    obsidian-ground: '#111210'
    obsidian-subtle: '#151613'
    obsidian-card: '#1a1b18'
    obsidian-popover: '#1d1e1a'
    obsidian-muted: '#1f201c'
    obsidian-stage: '#232420'
    obsidian-accent: '#252620'
    obsidian-hairline: '#2a2b26'
    obsidian-control-stroke: '#34352f'
    stone-muted-dark: '#a9a99f'
    bone-ink-dark: '#f2f2ee'
typography:
    display:
        fontFamily: "'Hanken Grotesk', ui-sans-serif, system-ui, -apple-system, sans-serif"
        fontSize: '2.75rem'
        fontWeight: 700
        lineHeight: 1.06
        letterSpacing: '-0.03em'
    headline:
        fontFamily: "'Hanken Grotesk', ui-sans-serif, system-ui, -apple-system, sans-serif"
        fontSize: '1.5rem'
        fontWeight: 700
        lineHeight: 1.2
        letterSpacing: '-0.02em'
    title:
        fontFamily: "'Hanken Grotesk', ui-sans-serif, system-ui, -apple-system, sans-serif"
        fontSize: '0.9875rem'
        fontWeight: 600
        lineHeight: 1.375
        letterSpacing: '-0.01em'
    body:
        fontFamily: "'Hanken Grotesk', ui-sans-serif, system-ui, -apple-system, sans-serif"
        fontSize: '1rem'
        fontWeight: 400
        lineHeight: 1.625
        letterSpacing: '0em'
    label:
        fontFamily: "'Hanken Grotesk', ui-sans-serif, system-ui, -apple-system, sans-serif"
        fontSize: '0.875rem'
        fontWeight: 600
        lineHeight: 1.25
        letterSpacing: '0em'
        fontFeature: 'tnum'
    mono:
        fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        fontSize: '0.8125rem'
        fontWeight: 400
        lineHeight: 1.4
        letterSpacing: '0em'
        fontFeature: 'tnum'
rounded:
    sm: '6px'
    md: '8px'
    lg: '10px'
    xl: '14px'
    full: '9999px'
spacing:
    xs: '4px'
    sm: '8px'
    md: '16px'
    grid-gap: '20px'
    lg: '24px'
    section: '48px'
components:
    button-primary:
        backgroundColor: '{colors.moss-olive}'
        textColor: '{colors.ground-light}'
        typography: '{typography.label}'
        rounded: '{rounded.lg}'
        height: '40px'
        padding: '8px 16px'
    button-primary-hover:
        backgroundColor: '{colors.moss-olive-hover}'
        textColor: '{colors.ground-light}'
    button-outline:
        backgroundColor: '{colors.ground-light}'
        textColor: '{colors.charcoal-ink}'
        typography: '{typography.label}'
        rounded: '{rounded.lg}'
        height: '40px'
        padding: '8px 16px'
    button-secondary:
        backgroundColor: '{colors.stone-stage}'
        textColor: '{colors.charcoal-ink}'
        typography: '{typography.label}'
        rounded: '{rounded.lg}'
        height: '40px'
        padding: '8px 16px'
    button-ghost:
        textColor: '{colors.charcoal-ink}'
        typography: '{typography.label}'
        rounded: '{rounded.lg}'
        height: '40px'
        padding: '8px 16px'
    button-destructive:
        backgroundColor: '{colors.brick-destructive}'
        textColor: '{colors.ground-light}'
        typography: '{typography.label}'
        rounded: '{rounded.lg}'
        height: '40px'
        padding: '8px 16px'
    badge-secondary:
        backgroundColor: '{colors.stone-stage}'
        textColor: '{colors.charcoal-ink}'
        rounded: '{rounded.md}'
        padding: '2px 8px'
    filter-chip-active:
        backgroundColor: '{colors.moss-olive}'
        textColor: '{colors.ground-light}'
        rounded: '{rounded.lg}'
        height: '34px'
        padding: '0 14px'
    filter-chip-idle:
        backgroundColor: '{colors.limestone-subtle}'
        textColor: '{colors.slate-olive-muted}'
        rounded: '{rounded.lg}'
        height: '34px'
        padding: '0 14px'
    input-default:
        backgroundColor: '{colors.ground-light}'
        textColor: '{colors.charcoal-ink}'
        rounded: '{rounded.lg}'
        height: '40px'
        padding: '4px 12px'
    search-pill:
        backgroundColor: '{colors.limestone-subtle}'
        textColor: '{colors.charcoal-ink}'
        rounded: '{rounded.full}'
        height: '40px'
        padding: '4px 12px 4px 40px'
    site-header:
        backgroundColor: '{colors.ground-light}'
        textColor: '{colors.charcoal-ink}'
        height: '68px'
        padding: '0 24px'
    product-card:
        backgroundColor: '{colors.ground-light}'
        textColor: '{colors.charcoal-ink}'
        rounded: '{rounded.xl}'
        padding: '16px'
    configurator-card:
        backgroundColor: '{colors.ground-light}'
        textColor: '{colors.charcoal-ink}'
        rounded: '{rounded.xl}'
        padding: '24px'
---

# Design System: Pesoprint

## Overview

**Creative North Star: "The Precision Workshop Bench"**

Pesoprint is built around the clarity of a well-lit, solo-run 3D-printing workshop: neutral architectural stone surfaces in Light Mode (`#ffffff` ground, `#f3f2ec` photo stages) and warm obsidian in Dark Mode (`#111210` ground, `#232420` photo stages), anchored by a single disciplined warm moss-olive accent (`#747142`). Every surface respects familiar e-commerce conventions without marketplace noise, making dual-path fulfilment—free or paid 3D model files alongside made-to-order physical prints in stocked filaments—legible at a glance.

Hierarchy comes from tight grotesque typography, crisp 1px warm hairlines, calm tonal stepping between grounds and photo stages, and tabular numeric discipline for prices, dimensions, weights, and ratings. The system deliberately refuses cluttered file-aggregator chrome, decorative eyebrows above headings, neon gradients, and gimmicks that hide filters or prices.

**Key Characteristics:**

- Dedicated Light and Dark Mode parity persisted in `localStorage` with a zero-FOUC head script honoring `prefers-color-scheme`.
- Warm moss-olive (`#747142`) reserved for brand identity, primary actions, active filters, and selection focus.
- Self-hosted variable `Hanken Grotesk` for display and UI paired with `JetBrains Mono` for physical measurements (`mm`, `g`, file sizes).
- Flat-by-default card architecture relying on 1px hairlines, tonal photo stages, and restrained hover elevation.
- Dark-mode photographic glare control via brightness/contrast damping and subtle radial edge vignettes.

## Colors

Warm architectural neutrals in Light and Dark modes stay quiet behind physical product photography so moss-olive controls and real filament colours carry the chromatic signal.

### Primary

- **Warm Moss-Olive** (`#747142`, `--primary`): Anchor brand fill for primary CTAs, active filter chips, active gallery view toggles, cart count badge, brand mark (light mode), caret color, and navigation progress bar.
- **Deep Moss-Olive** (`#5e5c35`, `--primary-hover` light) / **Deepened Moss-Olive Dark** (`#646138`, `--primary-hover` dark): Hover fill for solid primary buttons.
- **Dark Olive Ink** (`#55532f`, `--accent-ink` light): High-contrast olive text token for inline links, "Free download" pricing emphasis, card title hover, and action icons on light grounds.
- **Pale Lichen-Olive** (`#c4bf7e`, `--accent-ink` and `--ring` dark): High-contrast dark-mode counterpart for links, focus rings, the brand mark, dark theme sun icon, selected colour swatch rings, and "Free download" emphasis. (Shipped slightly lighter than the earlier `#BEB979` sketch target for crisp contrast on `#111210` and `#1a1b18`.)

### Secondary

- **Workshop Ochre-Amber** (`#c28426`, `--star` light) / **Warm Amber Gold** (`#d99d3b`, `--star` dark): Exclusively for verified-buyer rating stars.
- **Workshop Brick Red** (`#b9382c`, `--destructive` light) / **Bright Brick Red** (`#dc5448`, `--destructive` dark): Reserved for destructive actions, form validation errors, and `aria-invalid` states.

### Neutral

- **Light Mode Surfaces & Borders:** Clean Neutral Ground (`#ffffff`, `--background` / `--card` / `--popover`), Warm Limestone (`#f8f7f3`, `--surface-subtle` for footer, search pill, category tiles, segmented tracks, and spec tables), Warm Stone Stage (`#f3f2ec`, `--surface-stage` / `--secondary` / `--muted` for 4:3 photo stages and secondary controls), Muted Parchment (`#eeede4`, `--accent` for hover fills and active nav pills), Warm Hairline (`#e5e4dc`, `--border`), and Stone Control Stroke (`#d9d8ce`, `--input` and card hover border).
- **Light Mode Inks:** Charcoal Stone Ink (`#181916`, `--foreground`) for headings and primary copy; Weathered Slate-Olive (`#555449`, `--muted-foreground`) for secondary descriptions, metadata, and icons.
- **Dark Mode Surfaces & Borders:** Warm Obsidian (`#111210`, `--background`), Obsidian Slate (`#151613`, `--surface-subtle` for sticky header, footer, category tiles, and spec tables), Dark Workshop Card (`#1a1b18`, `--card` for cards, configurator panels, and dark inputs), Elevated Obsidian (`#1d1e1a`, `--popover`), Muted Obsidian (`#1f201c`, `--muted`), Charcoal Photo Stage (`#232420`, `--surface-stage` / `--secondary`), Dark Hover Surface (`#252620`, `--accent`), Obsidian Hairline (`#2a2b26`, `--border`), and Obsidian Control Stroke (`#34352f`, `--input`).
- **Dark Mode Inks:** Warm Bone Ink (`#f2f2ee`, `--foreground`) for primary text; Muted Stone Ink (`#a9a99f`, `--muted-foreground`) for secondary copy and metadata.

### Named Rules

**The Split-Accent Contrast Rule.** Use `--primary` (`#747142`) strictly for solid filled controls with white ink (`#ffffff`), borders, and small graphic marks; never set body-sized text directly in `#747142`. Inline olive text always uses `--accent-ink` (`#55532f` in Light Mode, `#c4bf7e` in Dark Mode) so legibility stays AA-safe on every surface.

**The Real-Filament Priority Rule.** Keep UI chrome strictly within warm stone, obsidian, and moss-olive so stocked filament swatches and product photographs own all chromatic variety on the page.

## Typography

**Display Font:** Hanken Grotesk (self-hosted variable `.woff2`, weights `100–900`, fallback `ui-sans-serif, system-ui, -apple-system, sans-serif`)
**Body Font:** Hanken Grotesk (same self-hosted geometric grotesque family)
**Label/Mono Font:** JetBrains Mono (self-hosted variable `.woff2`, weights `100–800`, fallback `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`)

**Character:** Crisp, approachable geometric grotesque proportions keep storefront headlines tight and scannable while `JetBrains Mono` lends physical workshop honesty to millimetre dimensions, gram weights, and file metadata.

### Hierarchy

- **Display** (`700`, `2.25rem` mobile → `2.75rem` / `44px` on `sm:+`, line-height `1.06`, tracking `-0.03em`): Home hero headline (`3D models, ready to print.`). Balanced wrapping (`text-wrap: balance`).
- **Headline** (`700`, `1.5rem` / `24px` section headings at `-0.02em`; `1.875rem` → `2.125rem` / `34px` product detail H1 at `-0.025em`): Primary page and section dividers (`Featured`, `New models`, `Categories`, model titles).
- **Title** (`600`, `0.9875rem` / `15.8px`, line-height `1.375` on product cards; `1.25rem` / `20px` bold on secondary content headings like `About this model`): Model names inside cards and sub-section headers.
- **Body** (`400`, `1rem` / `16px` standard, `1.0625rem` / `17px` hero lead, `0.875rem` / `14px` supporting UI copy, line-height `1.625`): Descriptions, configurator guidance, and legal text. Hero copy caps at `46ch`; long-form prose caps at `65ch` (`max-w-prose`).
- **Label** (`600` for CTAs/links, `500` for nav/chips/counts, `0.875rem` / `14px` standard, `0.8125rem` / `13px` card pricing, `0.75rem` / `12px` compact metadata and badges): Buttons, filter links, ratings, and EUR VAT-inclusive pricing lines.
- **Mono** (`400`, `0.8125rem` / `13px` dimensions and filament weight, `0.75rem` / `12px` file format and byte sizes): Physical specs (`X × Y × Z mm`, `about N g`, `STL, 1.4 MB`) inside the product details specification block.

### Named Rules

**The Tabular Numbers Rule.** Every price (`€XX.XX`), rating (`4.7 (12)`), download count, quantity input, cart badge, model count, and physical dimension applies `tabular-nums` so columns and dynamic totals never jitter as values change.

**The Title-First Hierarchy Rule.** Cards and sections open directly with their heading—never with uppercase eyebrow or kicker text above the title.

## Layout

All storefront routes sit inside a centered `72rem` (`1152px`, `max-w-6xl`) container with `16px` (`px-4`, `12px` inside the narrow mobile header) horizontal padding expanding to `24px` (`sm:px-6`) from `640px` upward. The sticky top header spans `64px` (`h-16`) on mobile and `68px` (`sm:h-17`) on desktop, keeping the full opening hero and the `Featured` catalog row immediately reachable inside a `1440×900` first viewport.

Vertical section rhythm uses `40px` (`gap-10`) on small viewports and `48px` (`md:gap-12`) on medium and larger screens, with `28px`–`32px` top padding (`pt-7 md:pt-8`) and `64px`–`80px` bottom padding (`pb-16 md:pb-20`) on the home canvas (`py-10` on product detail).

- **Hero Split:** Single column below `1024px`, shifting at `lg:` to an asymmetric 2-column grid (`minmax(0, 1.08fr) minmax(0, 1fr)`, `40px` gap) pairing the headline/CTAs with the 3-model `16:8.2` workshop triptych.
- **Catalog Product Grid:** 1 column mobile → 2 columns at `640px` (`sm:`) → 4 columns at `1024px` (`lg:`), with a consistent `20px` (`gap-5`) gutter.
- **Category Grid:** 1 column mobile → 2 columns at `640px` → balanced 3-, 4-, or 5-column desktop row matching populated category count (`gap-4`, `16px`), avoiding orphan tiles.
- **Product Detail Split:** Single column below `1024px`, shifting at `lg:` to `minmax(0, 1.25fr) minmax(0, 1fr)` (`40px` gap) with the `ProductGallery` sticky at `top: 96px` (`top-24`) beside the right-hand configurator and specification stack.

## Elevation & Depth

Pesoprint is **flat by default**. Structural separation relies on `1px` warm hairlines (`--border`) and subtle tonal steps between the page ground (`#ffffff` / `#111210`), subtle containers (`#f8f7f3` / `#151613`), card surfaces (`#ffffff` / `#1a1b18`), and photo stages (`#f3f2ec` / `#232420`). Shadows appear only as whisper-thin control bevels or restrained hover elevation on interactive cards.

### Shadow Vocabulary

- **Control Micro-Bevel** (`box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05)`): Applied at rest to primary, destructive, and outline buttons, inputs, active filter chips, active view toggles, and colour swatches.
- **Card Hover Lift — Light** (`box-shadow: 0 6px 20px -8px rgba(24, 25, 22, 0.14)`): Applied on `ProductCard` hover alongside a border shift from `#e5e4dc` to `#d9d8ce`.
- **Card Hover Lift — Dark** (`box-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.45)`): Applied on `ProductCard` hover in Dark Mode alongside a border shift from `#2a2b26` to `#34352f`.
- **Swatch Ring Stack** (`box-shadow: 0 0 0 1px var(--color-border)` at rest; `0 0 0 2px var(--color-primary)` selected light; `0 0 0 2px var(--color-accent-ink)` selected dark): Separates real filament swatch colours cleanly from card backgrounds without heavy drop shadows.
- **Focus Ring** (`3px` translucent ring at `ring-ring/40`–`50`, `#747142` light / `#c4bf7e` dark): Consistent keyboard focus halo across buttons, inputs, chips, header links, and radio cards.

**Dark-Mode Photo Glare Control & Browser Surfaces:** Inside Dark Mode photo stages (`4:3` cards, `4:3` gallery, `16:8.2` hero triptych), product images apply `brightness(0.82)`–`0.84` and `contrast(1.06)` beneath a soft radial vignette (`radial-gradient(ellipse at center, transparent 52%, rgba(17, 18, 16, 0.34) 100%)`) so bright studio backgrounds blend naturally into obsidian cards. The sticky header uses translucent glass blur (`bg-background/85 backdrop-blur-md` light; `bg-surface-subtle/85 backdrop-blur-md` dark). Native browser chrome honors `color-scheme: light | dark`, thin custom scrollbars (`scrollbar-color: var(--input) transparent`), olive text caret (`caret-color: var(--primary)`), `text-underline-offset: 0.22em`, and translucent moss-olive/lichen `::selection` highlights (`24%` `--primary` light / `30%` `--accent-ink` dark).

### Named Rules

**The Flat-By-Default Rule.** Resting cards, spec boxes, and category tiles carry zero drop shadow; use 1px borders and tonal stage shifts at rest, reserving elevation shadows exclusively for pointer hover on clickable catalog cards.

**The Glare-Damped Dark Stage Rule.** Every photographic product stage in Dark Mode applies brightness damping (`0.82–0.84`), subtle contrast lift (`1.06`), and a dark obsidian radial edge vignette so studio photographs never glare against `#111210`.

## Shapes

Corner geometry derives mathematically from a single `--radius: 0.625rem` (`10px`) base token, yielding clean machined curves that feel engineered rather than bubbly:

- **Tight corners (`6px`, `--radius-sm`):** Inline micro focus outlines and compact highlights.
- **Compact corners (`8px`, `--radius-md`):** Badges, extra-small buttons, and active tabs inside the Photos / 3D segmented toggle.
- **Control corners (`10px`, `--radius-lg`):** Standard buttons (including header Sign in), text inputs, selects, offer filter chips, ThemeToggle, CartLink, material radio cards, and gallery thumbnails.
- **Container corners (`14px`, `--radius-xl`):** `ProductCard`, `HeroShowcase` triptych, `ProductGallery` frame, `GetThisModel` configurator panel, `Details` spec card, category tiles, and empty-state dashed frame.
- **Full pills (`9999px`, `rounded-full`):** Reserved strictly for three elements—the centered desktop header search bar, the circular cart item count badge, and circular filament `ColourSwatch` chips (solid fill or equal-slice `conic-gradient` for multicolour prints).

All product photography containers lock to a `4:3` aspect ratio (`aspect-[4/3]`) on catalog cards, gallery main stages, and gallery thumbnails (`96px` wide), while the home hero triptych locks to `16:8.2` split into three equal columns with vertical hairline dividers.

## Components

Controls feel tactile, direct, and unhurried—responding within `150ms` (`180ms cubic-bezier(0.22, 1, 0.36, 1)` on Light ↔ Dark theme switches, `300ms` on subtle image hover zooms), with every motion rule respecting `prefers-reduced-motion`.

### Buttons

Crisp, confident, and clearly tiered from a single moss-olive primary action down to quiet inline links.

- **Shape:** Standard control radius (`10px`, `--radius-lg`); `8px` (`--radius-md`) for `xs` size. Heights: `26px` (`xs`), `34px` (`sm`), `40px` (`default`), `44px` (`lg`, `15px` font, `24px` horizontal padding).
- **Primary (`default`):** Moss-olive fill (`#747142`), pure white semibold text (`#ffffff`), `shadow-xs`, padding `8px 16px` (`default`).
- **Hover / Focus:** Primary darkens to `#5e5c35` (light) / `#646138` (dark) in `150ms`; keyboard focus shows a `3px` ring (`--ring` at `45%` opacity).
- **Secondary / Outline / Ghost / Destructive / Link:** Outline pairs `1px` `--border` on `--background` (`--card` dark) with hover fill `--accent`; Secondary sits on `--surface-stage`; Ghost is borderless until `--accent` hover; Destructive uses `--destructive` with white text; Link renders `--accent-ink` with `underline-offset-4` hover underline.

### Chips

Quiet filter controls and compact status tags that never compete with product imagery.

- **Filter Chips (`FilterLink` in `CatalogBrowser`):** `34px` height, `10px` radius, `0 14px` padding, `14px` medium weight. Idle state uses `--surface-subtle` fill, `1px` `--border`, and `--muted-foreground` text; active state (`aria-current="true"`) flips to solid `--primary` (`#747142`) with `#ffffff` text and `shadow-xs`.
- **Badges (`Badge`):** `8px` radius, `2px 8px` padding, `12px` medium `tabular-nums`. `secondary` uses `--secondary` fill with subtle border (`border-border/70`); `default` uses solid `--primary`.

### Cards / Containers

Title-first, full-card click targets with clear dual-path EUR pricing and zero clutter.

- **Product Card (`ProductCard`):** `14px` radius (`rounded-xl`), `1px` `--border`, `--card` fill (`#ffffff` / `#1a1b18`). Top `4:3` `--surface-stage` image bay with bottom hairline and subtle `1.03` scale zoom on hover (`300ms`). Internal body padding `16px` (`p-4`): title (`15.8px` semibold, shifts to `--accent-ink` on hover) paired with right-aligned amber star rating, optional category + download count row (`12px` muted), and bottom-pinned inline pricing (`Free download · Print from €XX.XX incl. VAT`, `13px` tabular-nums with `Free download` highlighted in `--accent-ink`).
- **Category Tiles & Spec Panels:** `14px` radius, `1px` `--border`, `--surface-subtle` fill, `16px` padding. Category tiles shift border to `--primary/50` and nudge their trailing chevron `2px` right on hover.

### Inputs / Fields

Structured, accessible controls that shift cleanly into high-contrast focus without layout jump.

- **Style:** `40px` height (`h-10`), `10px` radius (`rounded-lg`), `1px` `--input` border (`#d9d8ce` light / `#34352f` dark), `--background` light / `--card` dark fill, `4px 12px` padding, `shadow-xs`. Native sort `<select>` uses `34px` height (`h-8.5`) on `--surface-subtle` (`--card` dark) with a custom chevron icon.
- **Header Search Pill:** `40px` height, `9999px` pill radius, `--surface-subtle` (`--card` dark) fill, `40px` left icon padding, shifting to `--background` on focus.
- **Focus / Error / Disabled:** Focus switches border to `--ring` with a `3px` `ring-ring/40` halo; invalid inputs shift border and ring to `--destructive`; disabled fields dim to `50%` opacity.

### Navigation

Uncluttered sticky single-row header paired with a compact two-column workshop footer.

- **Site Header:** Sticky `64px`–`68px` bar with translucent backdrop blur and `1px` bottom `--border`. Left cluster holds the `28px` isometric cube `BrandMark` (`#747142` light / `#c4bf7e` dark) + bold `Pesoprint` wordmark and `Models` nav pill (`bg-accent` when active). Center holds the `max-w-md` pill search input (collapsing to an icon link on `<768px`). Right holds the compact `ThemeToggle` (sun/moon CSS-swapped with zero hydration mismatch), `CartLink` (with moss-olive circular count badge when `> 0`), and `Sign in` primary button (or account icon/label buttons when signed in).
- **Site Footer:** `--surface-subtle` ground separated by a top `1px` `--border`, pairing the compact wordmark and VAT-inclusive positioning note on the left with Shop and Legal link rows on the right.

### Product Configurator & 3D Gallery

Inline, progressive-enhancement commerce controls built for zero-modal configuration.

- **Product Gallery (`ProductGallery`):** Sticky `4:3` `--surface-stage` frame (`14px` radius) hosting product photos or the on-demand `LazyModelViewer` 3D preview, controlled by a compact `Photos | 3D view` segmented toggle (`--surface-subtle` track, solid `--primary` active pill) and `96px` horizontal `4:3` thumbnails (`2px` `--primary` active border).
- **Print Configurator (`GetThisModel` / `OrderPrint`):** `14px` `--card` container (`20px–24px` padding) separating Digital File actions from Physical Print options with a `1px` hairline rule. Materials render as selectable radio cards (`10px` radius, `has-checked:border-primary` and subtle `7%`/`15%` moss-olive tint); stocked colours render as `32px` circular `ColourSwatch` radios (single hex or `conic-gradient` for multicolour) with a diagonal strike-through and `40%` opacity when out of stock, always paired with a live-region text summary (`Chosen: PLA, Matte Olive`) and live price total on the `lg` Add to cart button.

## Do's and Don'ts

### Do:

- **Do** use `--accent-ink` (`#55532f` light / `#c4bf7e` dark) for olive text, links, and "Free download" labels, keeping `--primary` (`#747142`) for solid buttons, active filter chips, and graphic marks.
- **Do** apply `tabular-nums` to every price, rating, count, quantity, and physical measurement, and format `mm` / `g` / file-size specs in `JetBrains Mono`.
- **Do** pair every circular `ColourSwatch` with an explicit text colour label (and live selection readout) so colour availability never relies on swatch hue alone.
- **Do** keep `4:3` warm-stone photography stages (`--surface-stage`) with Dark Mode brightness/contrast damping and radial vignetting so product photos sit comfortably in both themes.
- **Do** preserve progressive enhancement on filters, search, and configurator radios (standard GET/POST forms with clean URLs and `<noscript>` fallbacks) and respect `prefers-reduced-motion`.

### Don't:

- **Don't** add uppercase eyebrow or kicker labels above hero headlines, section headings, or product card titles.
- **Don't** put resting drop shadows on cards, spec lists, or category tiles—rely on 1px hairlines and tonal stepping at rest, saving elevation for card hover states.
- **Don't** introduce secondary marketing accent hues, gradients, or promotional banners that compete with moss-olive controls and real filament colours.
- **Don't** set body copy or links directly in `#747142` on light or dark backgrounds where contrast falls short of AA, and don't fall back to system fonts or Inter for display headings.
- **Don't** hide EUR VAT-inclusive dual pricing, physical dimensions, or filter controls behind hover reveals or modal detours.
