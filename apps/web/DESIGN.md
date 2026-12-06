---
name: Pesoprint
description: A calm, light 3D-model shop that signposts its three ways (free file, file to buy, print) like a station.
colors:
    signal: '#c05c45'
    signal-deep: 'oklch(0.5 0.13 35)'
    signal-deeper: 'oklch(0.44 0.12 35)'
    signal-soft: 'oklch(0.945 0.025 35)'
    ink: 'oklch(0.22 0.005 270)'
    ink-soft: 'oklch(0.47 0.008 270)'
    ink-faint: 'oklch(0.66 0.008 270)'
    ground: 'oklch(0.973 0.002 100)'
    panel: 'oklch(1 0 0)'
    photo: 'oklch(0.945 0.004 85)'
    well: 'oklch(0.945 0.002 100)'
    rule: 'oklch(0.905 0.004 100)'
    rule-strong: 'oklch(0.8 0.005 100)'
    destructive: 'oklch(0.52 0.19 25)'
typography:
    display:
        fontFamily: 'Schibsted Grotesk Variable, Inter Variable, ui-sans-serif, sans-serif'
        fontSize: 'clamp(2.6rem, 5vw, 4.25rem)'
        fontWeight: 700
        lineHeight: 0.98
        letterSpacing: '-0.035em'
        fontFeature: 'normal'
    headline:
        fontFamily: 'Schibsted Grotesk Variable, Inter Variable, ui-sans-serif, sans-serif'
        fontSize: 'clamp(2rem, 3.4vw, 2.75rem)'
        fontWeight: 700
        lineHeight: 1.05
        letterSpacing: '-0.03em'
    section:
        fontFamily: 'Schibsted Grotesk Variable, Inter Variable, ui-sans-serif, sans-serif'
        fontSize: '1.5rem'
        fontWeight: 700
        lineHeight: 1.33
        letterSpacing: '-0.02em'
    sign:
        fontFamily: 'Schibsted Grotesk Variable, Inter Variable, ui-sans-serif, sans-serif'
        fontSize: '1.125rem'
        fontWeight: 700
        lineHeight: 1.25
        letterSpacing: '-0.01em'
    title:
        fontFamily: 'Schibsted Grotesk Variable, Inter Variable, ui-sans-serif, sans-serif'
        fontSize: '1.0625rem'
        fontWeight: 600
        lineHeight: 1.375
        letterSpacing: '-0.01em'
    label:
        fontFamily: 'Schibsted Grotesk Variable, Inter Variable, ui-sans-serif, sans-serif'
        fontSize: '0.9375rem'
        fontWeight: 600
        lineHeight: 1.4
    body:
        fontFamily: 'Inter Variable, ui-sans-serif, system-ui, sans-serif'
        fontSize: '1rem'
        fontWeight: 400
        lineHeight: 1.5
        fontFeature: "'cv11', 'ss01'"
    lead:
        fontFamily: 'Inter Variable, ui-sans-serif, system-ui, sans-serif'
        fontSize: '1.125rem'
        fontWeight: 400
        lineHeight: 1.625
        fontFeature: "'cv11', 'ss01'"
    meta:
        fontFamily: 'Inter Variable, ui-sans-serif, system-ui, sans-serif'
        fontSize: '0.75rem'
        fontWeight: 400
        lineHeight: 1.33
        fontFeature: "'cv11', 'ss01'"
rounded:
    sm: '0.3rem'
    md: '0.4rem'
    pictogram: '0.375rem'
    lg: '0.5rem'
    full: '9999px'
spacing:
    hair: '2px'
    xs: '8px'
    sm: '12px'
    md: '16px'
    card-gap: '20px'
    lg: '24px'
    xl: '32px'
    section: '56px'
    gutter-mobile: '16px'
    gutter: '24px'
    container: '84rem'
components:
    button-primary:
        backgroundColor: '{colors.signal-deep}'
        textColor: '{colors.panel}'
        typography: '{typography.label}'
        rounded: '{rounded.md}'
        padding: '0 16px'
        height: '40px'
    button-primary-hover:
        backgroundColor: '{colors.signal-deeper}'
    button-ink:
        backgroundColor: '{colors.ink}'
        textColor: '{colors.panel}'
        typography: '{typography.label}'
        rounded: '{rounded.md}'
        height: '40px'
    button-outline:
        backgroundColor: '{colors.panel}'
        textColor: '{colors.ink}'
        typography: '{typography.label}'
        rounded: '{rounded.md}'
        height: '40px'
    button-outline-hover:
        backgroundColor: '{colors.ground}'
    button-ghost-hover:
        backgroundColor: '{colors.well}'
        textColor: '{colors.ink}'
    input:
        backgroundColor: '{colors.panel}'
        textColor: '{colors.ink}'
        typography: '{typography.body}'
        rounded: '{rounded.md}'
        padding: '4px 12px'
        height: '40px'
    panel:
        backgroundColor: '{colors.panel}'
        textColor: '{colors.ink}'
        rounded: '{rounded.lg}'
    pictogram:
        backgroundColor: '{colors.signal}'
        textColor: '{colors.panel}'
        rounded: '{rounded.pictogram}'
        size: '24px'
    pictogram-off:
        backgroundColor: '{colors.ground}'
        textColor: '{colors.ink-faint}'
        rounded: '{rounded.pictogram}'
        size: '24px'
    way-sign:
        backgroundColor: '{colors.panel}'
        textColor: '{colors.ink}'
        typography: '{typography.sign}'
        rounded: '{rounded.lg}'
        padding: '20px'
    filter-chip:
        backgroundColor: '{colors.panel}'
        textColor: '{colors.ink-soft}'
        typography: '{typography.label}'
        rounded: '{rounded.md}'
        height: '40px'
    filter-chip-active:
        backgroundColor: '{colors.signal-soft}'
        textColor: '{colors.ink}'
    badge-primary:
        backgroundColor: '{colors.signal-deep}'
        textColor: '{colors.panel}'
        rounded: '{rounded.sm}'
        padding: '2px 6px'
    badge-primary-hover:
        backgroundColor: '{colors.signal-deeper}'
    badge-soft:
        backgroundColor: '{colors.signal-soft}'
        textColor: '{colors.signal-deep}'
        rounded: '{rounded.sm}'
        padding: '2px 6px'
    nav-link:
        textColor: '{colors.ink-soft}'
        typography: '{typography.label}'
        height: '64px'
    footer:
        backgroundColor: '{colors.ink}'
        textColor: '{colors.panel}'
---

# Design System: Pesoprint

## Overview

**Creative North Star: "The Calm Station"**

The shop is a quiet Nordic station concourse. Every model can be reached three ways (Free file, File to buy, Print), and those ways are signposted like platforms: a small brick-red pictogram tile, a short grotesk name, a line of plain explanation, an arrow. Everything else steps back. The ground is a barely warm off-white, content sits on white sign panels edged by a single hairline, and the object photos sit on their own pale neutral so the model, not the interface, is the thing you look at.

Density is moderate and airy. One container (84rem) holds every storefront page; sections are separated by thin rules and generous vertical space rather than by colour bands. The signal family is scarce by design: the brick itself (#C05C45) marks the way pictograms and active states (the nav underline, the selected filter, the selected thumbnail, the checked swatch), and its deep shade carries the one primary action in a view. It never fills an area larger than a control or a tile. Motion is short and ease-out: a panel lifts two pixels, an arrow slides four, nothing bounces.

The system rejects the industrial parts-catalogue look (heavy blue, dense spec grids, busy chrome) and the dark tech/gamer neon look. It is light only; there is no dark theme.

**Key Characteristics:**

- Light neutral ground, white sign panels, hairline grey rules.
- One signal colour family, brick red, reserved for the three ways, the primary action and active states: the anchor for marks, its deep shade wherever it carries text.
- Ink-black Schibsted Grotesk for headings, sign text, labels and prices; Inter for running text.
- Three pictograms (download, file box, printer) in rounded tiles as the recurring signature, lit where a way exists and greyed where it does not.
- Flat at rest; a soft ink shadow and a 2px lift only on hover of a clickable panel.
- One ink focus ring everywhere.

## Colors

A near-achromatic, faintly warm light palette with one brick-red signal family and an ink that is almost black with a trace of blue.

### Primary

- **Station Brick** (signal, the owner's pinned anchor): the colour of marks that carry no words. It fills the way pictograms and draws the nav underline of the current page, the active filter border, the selected gallery thumbnail border, the checked colour-swatch ring and the text caret. Each is a non-text mark at 3:1 or better (4.3:1 on white, 4.0:1 on the ground). White text on it is only 4.3:1, so it never carries words.
- **Brick Deep** (signal-deep, about #9F422B): the brick wherever it carries text. It fills the primary button and the default badge (white text, 6.4:1) and is the shadcn `primary`, so done order-progress steps, the paid-order check and admin text links use it too. It is also the hover colour of text links and the text of the soft badge (5.4:1 on Brick Wash).
- **Brick Deeper** (signal-deeper, about #88341F): the hover state of every Brick Deep fill (primary button, default badge).
- **Brick Wash** (signal-soft, about #FDE7E2): the background of the active filter chip, the soft badge and text selection. Never used as a large area.

### Neutral

- **Concourse** (ground, about #F6F6F5): the page background, the outline-button hover, the off pictogram tile, the header search field.
- **Sign White** (panel, #FFFFFF): panels, cards, the header bar, inputs, popovers.
- **Photo Grey** (photo, about #EEEDEA): the slot behind every product photo and placeholder, slightly warmer than the ground so photos read as their own surface.
- **Well** (well, about #EDEDEB): secondary and ghost button fills, muted and accent backgrounds of the shadcn primitives.
- **Hairline** (rule, about #E0E0DD): panel borders, section dividers, list dividers, the global border colour.
- **Firm Rule** (rule-strong, about #BEBEBA): input and outline-button borders, the swatch ring, the scrollbar thumb, a panel's border on hover.
- **Ink** (ink, about #1A1A1D): all headings and body text, the ink button, the logo tile, the footer band, the focus ring.
- **Soft Ink** (ink-soft, about #595B5F): secondary text, meta rows, inactive nav and filter labels, icons beside text. 6.8:1 on white.
- **Faint Ink** (ink-faint, about #909297): decoration and disabled states only (empty-photo icon, off pictogram glyph). 3.1:1 on white, so never for text a reader needs.
- **Fault Red** (destructive, about #BE222A): destructive buttons and invalid field borders only. It is a separate, cooler red from the signal and is never used decoratively.

### Named Rules

**The One Signal Rule.** One brick family marks exactly three things: the three ways, the primary action, and the active state. One brick-filled button per view; any other strong action uses the ink button.

**The Marks-And-Words Rule.** The anchor brick (#C05C45) is for marks: pictogram tiles, bars, borders, rings. Wherever brick carries words (a button label, a badge, link text), it is Brick Deep, with Brick Deeper for hover.

**The Tile-Scale Rule.** Signal fills stay at control or tile scale (at most a 48px pictogram or a button). No signal banners, bands, section backgrounds or large blocks.

**The Faint-Is-Decoration Rule.** Faint Ink is for glyphs that carry no information on their own and for disabled states. Anything a person has to read uses Soft Ink or Ink.

## Typography

**Display Font:** Schibsted Grotesk Variable (falls back to Inter Variable, then ui-sans-serif), self-hosted via fontsource.
**Body Font:** Inter Variable with optical sizing (falls back to ui-sans-serif, system-ui), self-hosted via fontsource.

**Character:** Schibsted Grotesk is the signage voice: compact, bold, tightly tracked, used for everything you would read on a sign (headings, way names, labels, buttons, prices, counts). Inter carries the reading text with its alternate forms on (cv11, ss01). The sign face resets those features and uses proportional figures; tabular figures are used only where numbers align in columns (counts, file sizes, quantity inputs).

### Hierarchy

- **Display** (700, clamp(2.6rem, 5vw, 4.25rem), line-height 0.98, -0.035em): the home headline only.
- **Headline** (700, clamp(2rem, 3.4vw, 2.75rem), 1.05, -0.03em): the product title and other page titles on operate pages.
- **Section** (700, 1.5rem, -0.02em): section headings such as Featured, New models, Browse by category, About this model.
- **Sign** (700, 1.125rem, -0.01em): the name line of a way sign and the large sign links.
- **Title** (600, 1.0625rem, snug, -0.01em): product card titles.
- **Label** (600, 0.9375rem; 0.875rem in compact spots): buttons, nav links, filter chips, field labels, the "Get this model" heading, prices beside pictograms.
- **Lead** (400, 1.125rem, relaxed, max 46ch): the one explainer line under the home headline.
- **Body** (400, 1rem; 0.875rem from md up inside inputs and dense panels): running text and descriptions.
- **Meta** (400, 0.75rem): category and counts on cards, the footer legal line.

### Named Rules

**The Sign Face Rule.** If it would be painted on a station sign (a heading, a way name, a button, a price, a count), it is set in Schibsted Grotesk. Sentences people read are set in Inter.

**The Sentence Case Rule.** No uppercase, no letter-spaced small caps, no eyebrow labels above headings. Hierarchy comes from size and weight in sentence case.

## Layout

Every storefront page (home, catalogue, product, cart, checkout, account pages) sits in one centred container of 84rem with a 16px side gutter, widening to 24px from the md breakpoint. Header and footer use the same container, so the left edge never moves between pages.

Sections stack vertically and are separated by a 1px Hairline top border plus space (28px above, 40px below for product rows; 56px for the category block), not by background changes. Spacing follows a 4px base with 8, 12, 16, 20 and 24px as the working steps inside components.

The product grid is one column on phones, two from 640px, three from 1024px and four from 1280px, with a 20px gap. On the home page each product row is capped at four cards (one row on a wide screen) and no model appears twice, so the front page stays a short signposted concourse rather than a thumbnail wall.

The home hero is a two-column grid on large screens (headline 1.25fr, search 1fr, aligned to the bottom), followed by the three way signs in a three-column row (stacked below md). The product page is a two-column grid on large screens (gallery 1.45fr, purchase column 1fr, 48px gap) with the gallery sticky at 96px from the top; below lg the columns stack.

## Elevation & Depth

The system is flat. Depth comes from tone (white panels on the Concourse ground, Photo Grey slots inside them) and from 1px Hairline borders. Shadows appear only as a response to hover on a panel that is a link, paired with a 2px upward lift and a firmer border; under reduced motion the lift is removed and only the shadow and border change remain.

### Shadow Vocabulary

- **Hover lift, card** (`box-shadow: 0 10px 24px -14px oklch(0.22 0.005 270 / 0.35)`): product cards on hover.
- **Hover lift, sign** (`box-shadow: 0 10px 24px -16px oklch(0.22 0.005 270 / 0.4)`): the home way signs on hover and focus.
- **Inset hairline** (`box-shadow: inset 0 0 0 1px` Hairline): the edge of an off pictogram tile.

### Named Rules

**The Flat-At-Rest Rule.** Nothing casts a shadow at rest. A shadow is the answer to a pointer, soft and ink-tinted, spread negative so it pools under the panel; never a hard or offset shadow.

## Shapes

Gently rounded and consistent. The base radius is 0.5rem: panels, cards, the gallery frame, the category list and large pictogram tiles use it (8px). Controls (buttons, inputs, filter chips, the logo tile, mid-size pictograms) use 0.4rem; badges and extra-small buttons use 0.3rem; the default 24px pictogram tile uses 0.375rem. Full rounding is kept for things that are physically round: colour swatches, count bubbles and progress pills. Borders are always 1px, except the 2px border of a selected gallery thumbnail and the 3px underline bar of the active nav link (rounded at the top).

## Components

### Buttons

Quiet, solid and sign-like: grotesk semibold, no uppercase, colour changes only.

- **Shape:** gently rounded (0.4rem); heights 40px default, 32px small, 28px extra-small, 48px large (52px for the home search pair).
- **Primary:** Brick Deep fill with white text; one per view, for the action that matters (Search, Add to cart, Checkout, Sign in on account pages). Hover darkens to Brick Deeper.
- **Ink:** Ink fill, white text; a strong action that is not the page's main one. Hover fades to 85% ink.
- **Outline:** white fill, Firm Rule border, Ink text; hover moves to Concourse fill and a Soft Ink border. Used for secondary actions such as View cart and file downloads.
- **Secondary / Ghost / Link:** Well fill (secondary), transparent with Well on hover (ghost), or underlined Ink text that turns Brick Deep on hover (link).
- **Transitions:** background, colour and border colour only, 150ms ease-out. Disabled is 50% opacity.

### Way Pictograms (signature)

The station signs of the system. Three Lucide pictograms (Download for Free file, FileBox for File to buy, Printer for Print) drawn white at 2.25 stroke, 60% of a rounded Station Brick tile. Sizes in use: 20px (inline "Not offered" list), 24px (cards and filter chips), 36px (product page signs), 48px (home signs). The off state is a Concourse tile with an inset Hairline edge and a Faint Ink glyph. Pictograms are always decorative (aria-hidden); the way is named in text beside them or in screen-reader text. Every card lists all three ways in the same order, lit or off, so the answer to "how can I get this?" is always in the same place.

### Way Signs

- **Home sign:** a white panel (padding 16px, 20px from md) holding a 48px pictogram, the way name in the Sign style, one line of Soft Ink explanation, and a Soft Ink arrow. On hover or focus the panel lifts 2px, its border firms to Soft Ink and the sign shadow appears; the arrow slides 4px right and turns Ink. 200ms ease-out-quart.
- **Product sign:** a white panel with a 36px pictogram, the way and price in the Sign style, a Soft Ink note, then the action (button, download list or print picker). Ways the model does not offer are listed under the signs as greyed 20px pictograms with their names, after "Not offered for this model:".

### Cards / Containers

- **Corner Style:** 0.5rem.
- **Background:** Sign White, with the photo in a 4:3 Photo Grey slot at the top (object-cover; an empty slot shows a Faint Ink box glyph).
- **Shadow Strategy:** flat at rest; hover lift, card (see Elevation & Depth) with a 2px rise and Firm Rule border.
- **Border:** 1px Hairline.
- **Internal Padding:** 16px sides, 14px top, 16px bottom.
- **Order:** title first (Title style), then a Meta row (category left; rating and download count right, tabular), then the three way pictograms with their values (Free, the file price, "from" the print price) pushed to the bottom.
- **Target:** the title link stretches over the whole card, so the card is one click target; the focus ring wraps the whole card at a 3px offset.

### Inputs / Fields

- **Style:** white fill, 1px Firm Rule border, 0.4rem radius, 40px tall, Inter text; the hover border is Soft Ink. Search fields carry a Soft Ink magnifier at the left. The header search sits on Concourse instead of white.
- **Focus:** the global ink focus ring (no glow, no colour change).
- **Error / Disabled:** an invalid field gets a Fault Red border plus a 1px Fault Red ring; disabled is 50% opacity.
- **Choice controls:** material radios use the signal as the accent colour; colour swatches are 36px circles with a 3px white gap and a Firm Rule ring, which becomes a 2px Station Brick ring when chosen; out-of-stock swatches are struck through with a diagonal ink line and named in text.

### Filter Chips

40px, 0.4rem, white with a Firm Rule border and Soft Ink grotesk label; hover firms the border and darkens the text. Active: Station Brick border, Brick Wash fill, Ink text. Way filters carry a 24px pictogram that is off when inactive and lit when active.

### Badges

Small grotesk semibold tags (0.75rem, 0.3rem radius). The soft badge (Brick Deep on Brick Wash) is the everyday variant; secondary (Well) and outline variants are neutral; the solid default badge (white on Brick Deep, Brick Deeper on hover) counts as a signal use.

### Navigation

- **Header:** a sticky 64px white bar with a Hairline bottom border. Logo at left: a 28px Ink tile with a white grotesk initial beside the bold wordmark (a placeholder mark while the name is a working name). Nav links (from lg up) are Soft Ink Label-style text the full bar height; hover turns them Ink; the current page is Ink with a 3px Station Brick bar along the bottom edge. Search field and account controls sit at the right; below md the search becomes an icon link.
- **Footer:** the one Ink band of the system, with 75% white text links in the grotesk that turn white and underline on hover, a short studio line, a Shop column and a "The small print" column, and a 15% white divider above the legal line.
- **Breadcrumbs:** small Soft Ink text with chevrons; the current page in Ink.

### Focus

One ring everywhere: a 2px Ink outline at a 2px offset, unlayered so no component can hide it. It reads on white and on the brick fills alike.

## Do's and Don'ts

### Do:

- **Do** show all three ways on every product card in the fixed order Free file, File to buy, Print, lit in Station Brick where offered and greyed where not.
- **Do** keep one brick-filled button per view and use the ink button for any other strong action.
- **Do** use #C05C45 for marks (pictograms, bars, borders, rings) and Brick Deep wherever brick carries text.
- **Do** set headings, way names, buttons, labels and prices in Schibsted Grotesk, sentence case, with negative tracking at heading sizes.
- **Do** put every storefront page in the 84rem container with 16px / 24px gutters and separate sections with a Hairline rule and space.
- **Do** keep panels flat at rest; on hover a clickable panel may lift 2px with the soft ink shadow, 200ms ease-out-quart, and drop the lift under reduced motion.
- **Do** place product photos on Photo Grey in a 4:3 frame.
- **Do** keep text on any fill at 4.5:1 or better (WCAG 2.2 AA is the product target).

### Don't:

- **Don't** put text, white or otherwise, on #C05C45; it measures 4.3:1.
- **Don't** use the brick family for large areas: no red banners, section backgrounds or full-width bands.
- **Don't** add a second accent hue; status and errors use Fault Red only where something is actually wrong.
- **Don't** use uppercase labels, eyebrows or kickers above headings.
- **Don't** use hard or offset shadows, glows, gradients or dark neon surfaces.
- **Don't** set readable text in Faint Ink, including placeholders.
- **Don't** fill the home page with rows of thumbnails: one row per section, no model shown twice.
- **Don't** use colour alone for a choice: swatches and pictograms are always named in text.
