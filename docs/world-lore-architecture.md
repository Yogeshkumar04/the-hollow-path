# World Lore Experience Architecture

## Route

`/world` is the canonical World Lore experience for THE HOLLOW PATH.

## Data Model

World content is currently local, typed, and deterministic in `lib/content.ts`.
The model is intentionally CMS-ready:

- `WorldRegion`: map marker, survival law, floor, kingdom, landmarks, threats
- `HollowFloor`: vertical world layer, pressure, traversal requirements
- `Kingdom`: political faction, doctrine, ruler, agenda, influence, danger
- `HiddenSecret`: progressive-disclosure lore record
- `LoreTimelineEvent`: historical event with region consequence

These types can later map one-to-one to Payload CMS or Sanity documents.

## Component System

- `WorldHero`: cinematic route entry
- `InteractiveWorldMap`: map markers, active region state, SVG route overlay
- `RegionExplorer`: detailed terrain and survival records
- `FloorExplorer`: vertical floor descent with SVG path animation
- `KingdomExplorer`: political analysis and kingdom metrics
- `HiddenSecretsSystem`: recoverable lore records with accessible disclosure
- `LoreTimeline`: era selection and historical consequence panel

## Animation Ownership

- Framer Motion owns local UI transitions, selected states, and panel swaps.
- GSAP owns scroll-triggered reveal and SVG path drawing through
  `data-gsap-reveal` and `data-svg-draw`.
- Reduced motion is respected globally in `app/globals.css` and
  `ScrollOrchestrator`.

## Accessibility

Interactive controls are buttons or links with semantic labels and
`aria-pressed` where stateful. The map has text equivalents through region
panels, so core lore is not dependent on pointer-only SVG interaction.

## SEO

`/world` ships with route metadata, Open Graph imagery, Twitter card metadata,
JSON-LD, and sitemap inclusion.
