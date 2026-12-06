---
version: 1
slug: 'app-routes-home-tsx'
primary_target: 'app/routes/home.tsx'
related_targets: ['app/routes/models.tsx', 'app/routes/product.tsx', 'app/routes/cart.tsx', 'app/routes/checkout.tsx']
---

# Surface Brief: Pesoprint Storefront (`app/routes/home.tsx`)

- **Scope:** Full customer storefront redesign starting with `/` (`apps/web/app/routes/home.tsx`) and carrying the unified Light + Dark `#747142` visual system across `/models`, `/categories/:slug`, `/models/:slug`, `/cart`, `/checkout`, `/orders`, `/orders/:id`, `/library`, `/favourites`, `/terms`, `/privacy`, `not-found`, and cohesive `/admin` chrome.
- **Visitor mode:** Persuade on `/` (home entry), Operate on catalogue, product configurator, cart, checkout, account, and admin surfaces, Read on legal pages.
- **Audience & job:** Both 3D-printer makers seeking reliable free/paid STL/3MF files and non-printer buyers ordering finished prints made to order in stocked materials and colours.
- **Primary proof:** Real catalogue models with transparent dual-path EUR VAT-inclusive pricing (free/paid file vs. printed to order), stocked filament colour swatches, physical dimensions/weight specs, verified-buyer ratings, and on-demand interactive 3D previews.
- **Craft bar:** Prusa / Bambu Lab Store / Printables — clean, trusted 3D-printing storefronts without marketplace noise.
- **Chosen sketch reference:** `.impeccable/mocks/decision/r4-canon.html` (and `.impeccable/mocks/decision/r2-canon.png` as visual tone reference). Build path: code-led (image generation at quota).

## Direction contract

- **THESIS:** Pesoprint delivers Prusa/Bambu-grade clarity for a solo 3D-printing workshop—pairing effortless familiar e-commerce navigation with unmistakable dual-path transparency (free/paid files alongside stocked-filament physical prints) and refusing both cluttered 3D-file-aggregator noise and over-designed gimmicks that hide prices or filters.
- **OWN-WORLD:** Neutral warm-stone architectural surfaces in both Light (`#FFFFFF` ground, `#F3F2EC` photo stages, `#E5E4DC` hairline rules, `#181916` ink) and Dark (`#111210` obsidian ground, `#1A1B18` cards, `#232420` photo stages, `#2A2B26` borders, `#F2F2EE` ink), anchored by warm moss-olive `#747142` (`#5E5C35` hover, `#BEB979` dark-mode link accent) for the geometric Pesoprint cube mark, primary CTAs, active filter states, and Sign in pill; paired with crisp geometric grotesque display/UI type (`Archivo` / `Plus Jakarta Sans` substitute → `Hanken Grotesk` + `JetBrains Mono` for tabular mm/g/EUR specs; never Inter-as-display) and warm ochre-amber `#C28426` verified rating stars.
- **STORY:** Within three seconds a visitor understands Pesoprint is a trusted solo workshop offering both digital 3D files and made-to-order physical prints in stocked colours, sees real models with clear EUR VAT-inclusive dual pricing and stocked colour swatches immediately in the first viewport, and clicks straight into browsing models, filtering by format/category, or inspecting and configuring a print.
- **FIRST VIEWPORT:** Sticky 68px neutral navbar (`#FFFFFF` light / `#151613` dark, 1px hairline border) with `#747142` Pesoprint cube mark + wordmark and `Models` link on the left, centered pill search input (`Search models...`), and compact Light/Dark theme toggle + Cart badge + `#747142` Sign in pill on the right; below it, a compact 2-column opening hero (left: bold 44px `3D models, ready to print.`, concise dual-path sentence, solid `#747142` `Browse models` primary CTA + quiet `Free downloads` secondary link; right: compact wide 2-model native 4:3 dual-path workshop diptych stage), immediately followed wholly inside the 1440×900 first viewport by the `Featured` 4-column product grid with 4:3 warm-stone photography stages (dark-mode dimmed/vignetted for glare control), title-first card layout (zero eyebrows above headings), verified amber rating indicator, and calm inline tabular `Free download · Print from €XX.XX incl. VAT` pricing, plus deduplicated `New models` and balanced `Categories` sections below. _(API schema note: `CatalogProductCard` carries cover, offers, rating, and downloads only; stocked filament colour swatches render on `/models/:slug`.)_
- **SIGNATURE INTERACTION & MOTION:** Smooth Light ↔ Dark workshop theme transition (persisted in `localStorage` + zero-FOUC head script honoring `prefers-color-scheme`), instant inline colour-swatch & material configurator feedback on `/models/:slug` (updating stocked availability and price clearly without modal detours), and crisp 150ms tactile card/control elevation transitions obeying `prefers-reduced-motion`.
- **FORM:** Category Standard Dual (Light + Dark `#747142`), standing canon chosen by the user on re-roll 4 (`r4-canon.html`), `seed:0282fe233acaf3df`.
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
