---
name: Digitilio
description: Senior marketing strategy, told calmly — amethyst ink, violet light, bold Poppins theses.
colors:
  amethyst-ink: "hsl(263 33% 35%)"
  amethyst-ink-hover: "hsl(263 33% 35% / 0.9)"
  amethyst-deep: "hsl(263 40% 32%)"
  violet-glow: "hsl(263 50% 48%)"
  heather: "hsl(270 42% 70%)"
  heather-mist: "hsl(270 13% 90%)"
  heather-line: "hsl(270 13% 85%)"
  heather-wash: "hsl(270 13% 90% / 0.08)"
  graphite: "hsl(0 0% 15%)"
  ash: "hsl(0 0% 45%)"
  paper-white: "hsl(0 0% 100%)"
  paper-veil: "hsl(0 0% 100% / 0.06)"
  graphite-night: "#17131f"
  signal-red: "hsl(0 84.2% 60.2%)"
typography:
  display:
    fontFamily: "Poppins, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Poppins, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Poppins, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  lede:
    fontFamily: "Poppins, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 300
    lineHeight: 1.625
  body:
    fontFamily: "Poppins, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Poppins, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.025em"
  stat:
    fontFamily: "Poppins, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
rounded:
  md: "10px"
  lg: "12px"
  xl: "16px"
  2xl: "24px"
  full: "9999px"
spacing:
  gutter-mobile: "16px"
  gutter: "24px"
  grid-gap: "24px"
  card-pad-sm: "28px"
  card-pad: "40px"
  section-sm: "80px"
  section: "112px"
  section-lg: "128px"
components:
  button-primary:
    backgroundColor: "{colors.amethyst-ink}"
    textColor: "{colors.paper-white}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "20px 32px"
  button-primary-hover:
    backgroundColor: "{colors.amethyst-ink-hover}"
    textColor: "{colors.paper-white}"
  button-nav:
    backgroundColor: "{colors.amethyst-ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "40px"
  card-situation:
    backgroundColor: "{colors.heather-wash}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.xl}"
    padding: "{spacing.card-pad}"
  card-service:
    backgroundColor: "{colors.paper-veil}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.xl}"
    padding: "{spacing.card-pad}"
  callout-band:
    backgroundColor: "{colors.amethyst-ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.xl}"
    padding: "40px 48px"
  stat-tile:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.amethyst-ink}"
    typography: "{typography.stat}"
    rounded: "{rounded.xl}"
    padding: "20px"
  input:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  chip-certificate:
    backgroundColor: "{colors.paper-veil}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.full}"
    padding: "10px 16px"
---

# Design System: Digitilio

## Overview

**Creative North Star: "Quiet Authority"**

Digitilio speaks like a senior advisor who doesn't need to raise her voice. Authority comes from the type: big, bold, tightly tracked Poppins headlines that read as theses ("Mniej przypadkowych działań."), set against generous white space and light, airy body copy. Structure is calm and legible: numbered points (`01`–`04`), thin dividing rules, two-column intro/argument splits, and cards that hold one idea each.

The atmosphere around that structure is **violet light**. Depth is carried by blurred amethyst and heather orbs that breathe slowly behind the content, a mesh gradient and drifting particles in the hero, and soft violet-tinted shadows under the things you can press. The page alternates between three grounds: paper white, a full amethyst band, and a near-black graphite night, so the scroll has a rhythm of light → colour → dark → light.

Interaction is confident and tactile: pill CTAs with a real shadow that grows on hover, arrows that nudge forward, cards that lift a few pixels, accent lines that extend under the pointer. Motion is part of the identity, not decoration on top of it: every section reveals itself on scroll with the same long, decelerating ease.

**Key Characteristics:**
- One typeface (Poppins 300–700) doing all the work; hierarchy by weight and size, never by a second family.
- Amethyst Ink as the single voice of action and emphasis; Heather as its lighter echo.
- Depth from light (blurred violet glows, gradients), not from heavy chrome.
- Numbered, line-ruled lists as the house way to present arguments, steps and services.
- Tactile CTAs: pill shape, shadow, hover lift, arrow nudge.
- Scroll reveals with `cubic-bezier(0.22, 1, 0.36, 1)` everywhere.

## Colors

A single violet family, from deep amethyst to pale heather, on white paper and graphite night.

### Primary
- **Amethyst Ink** (`amethyst-ink`): the brand's voice. Every primary CTA, the nav "Skontaktuj się" button, eyebrows and numbers on light grounds, the full-bleed Services band, the ForWhom callout band, the footer ground, focus rings, form focus borders. On hover it softens to `amethyst-ink-hover` (90%).
- **Amethyst Deep** (`amethyst-deep`) and **Violet Glow** (`violet-glow`): the two stops of the primary gradient and the strong glow; used for gradient fills, the `text-glow-strong` halo and the glow-pulse keyframes.

### Secondary
- **Heather** (`heather`): the lighter echo. Second stop of the hero headline gradient (Amethyst Ink → Heather, clipped to text), background glow orbs, the gradient accent line on cards, `shadow-glow`.

### Neutral
- **Paper White** (`paper-white`): the default ground for most sections, cards, inputs and stat tiles.
- **Graphite** (`graphite`): headlines and primary text. Never pure black.
- **Ash** (`ash`): body copy, ledes, descriptions, meta. The light-weight lede in Ash next to a bold Graphite headline is the signature contrast.
- **Heather Mist** (`heather-mist`): muted surfaces, tinted section washes, hero gradient midpoint.
- **Heather Line** (`heather-line`): borders and dividers (often at 70% opacity).
- **Heather Wash** (`heather-wash`): the barely-there fill of light cards.
- **Paper Veil** (`paper-veil`): translucent white (6%) for cards and chips sitting on amethyst or graphite grounds; rises to 10% on hover.
- **Graphite Night** (`graphite-night`): the one dark section (Benefits) and the `/wspolprace` hero. Text on it is white at 60–65% for body, full white for headings.
- **Signal Red** (`signal-red`): form errors only.

### Named Rules
**The One Voice Rule.** Amethyst Ink is the only colour that asks for action. If something is clickable and primary, it is Amethyst Ink; nothing else competes with it.

**The Three Grounds Rule.** A page moves between Paper White, an Amethyst band and Graphite Night. Don't introduce a fourth ground colour; tint within the violet family instead.

**The Light Not Black Rule.** Dark sections are Graphite Night (`#17131f`, a violet-black), never neutral black, and they always carry a faint violet glow.

## Typography

**Display Font:** Poppins (with sans-serif)
**Body Font:** Poppins (with sans-serif)

**Character:** A geometric sans used at both extremes: 700 with tight tracking for claims, 300 with loose leading for explanation. The tension between heavy thesis and light lede is the voice of "quiet authority".

Poppins is self-hosted via `@fontsource/poppins` (weights 300/400/500/600/700, latin + latin-ext for Polish diacritics).

### Hierarchy
- **Display** (700, 2.25rem → 3.75rem, 1.08, −0.025em): the hero headline only. The second sentence takes the Amethyst Ink → Heather gradient clipped to text.
- **Headline** (700, 1.875rem → 3rem, 1.08, −0.025em): section H2s ("Marketing działa. Tylko coraz trudniej…"), max ~20ch per line via `max-w-xl`/`max-w-3xl`.
- **Title** (600, 1.5rem → 1.875rem, 1.25, −0.025em): card and step titles, benefit names.
- **Lede** (300, 1.125rem → 1.25rem; hero up to 1.875rem, 1.625): the paragraph directly under a headline, in Ash, max ~42rem.
- **Body** (400, 1rem → 1.125rem, 1.625): descriptions, About copy, article text, in Ash.
- **Label** (500, 0.875rem → 1rem, +0.025em): eyebrows ("Znasz ten scenariusz?", "Jak mogę pomóc?") in Amethyst Ink on light, white/55–60% on dark; also button text and nav links (0.875rem).
- **Stat** (700, 1.875rem → 2.25rem, −0.025em): big numbers in stat tiles and case-study results, in Amethyst Ink.

### Named Rules
**The Thesis Rule.** Every section opens with an eyebrow (Label) and a Headline written as a claim, followed by a light Lede. Not a question-only headline, not a label-only header.

**The One Family Rule.** Poppins only. Hierarchy comes from weight (300 vs 700) and size, never from a second typeface or italics (italics appear only in article blockquotes).

## Layout

- **Container:** centred, `max-width: 1280px` (`max-w-7xl`), gutters 16px mobile / 24px from `sm`.
- **Section rhythm:** vertical padding 80px → 96px → 112px (`py-20 sm:py-24 lg:py-28`); hero and Problem go to 128px. Hero is full viewport height.
- **Intro + argument split:** the dominant pattern. Two columns at `lg` with asymmetric fractions (`0.9fr 1.1fr`, `0.85fr 1.15fr`, `1.35fr 0.65fr`) and wide gaps (64–112px): headline + lede left, the list or cards right. Stacks to one column below `lg`.
- **Numbered rows:** a `44px | 1fr` (60px from `sm`) grid; number in Amethyst Ink, title + description beside it, rows separated by Heather Line rules.
- **Card grids:** 2-up (Services), 3-column bento with `col-span-2` alternation (ForWhom), 4-up with vertical rules (Benefits, Process). Gaps 16–24px.
- **Breakpoints:** Tailwind defaults (`sm` 640, `md` 768, `lg` 1024, `xl` 1280, container `2xl` 1400). Most layout changes happen at `lg`.
- **Background grid:** an 80px line grid at 3.5–10% opacity, radially masked, sits behind hero, Services, Benefits and the closing CTA.

## Elevation & Depth

Depth is made of **light**. Behind content, large blurred orbs (360–520px, `blur(120–140px)`) of Amethyst Ink and Heather at 7–20% opacity drift and breathe (scale 1 → 1.1 over 12–16s). The hero layers a portrait photo at 35%, a seven-point radial mesh gradient, two pulsing orbs and floating particles (30 on desktop, 8 on mobile). On top of that light, interactive elements are lifted with soft violet-tinted shadows.

### Shadow Vocabulary
- **Soft** (`box-shadow: 0 4px 24px rgba(96, 61, 133, 0.12)`): resting lift for cards that should feel touchable.
- **Medium** (`box-shadow: 0 8px 40px rgba(96, 61, 133, 0.18)`): hover state of lifted cards.
- **Strong** (`box-shadow: 0 12px 50px rgba(96, 61, 133, 0.25)`): hero media, modals.
- **Glow** (`box-shadow: 0 0 50px hsl(270 42% 70% / 0.4)`): halo around a highlighted element on dark or amethyst.
- **Glow Strong** (`box-shadow: 0 8px 60px hsl(263 50% 48% / 0.35)`): the most emphatic halo, for a single focal CTA.
- **Glass** (`box-shadow: 0 8px 32px rgba(96, 61, 133, 0.15)`): paired with the glass card (white 5%, `backdrop-filter: blur(10px)`, white 10% border) on dark grounds.
- **CTA** (Tailwind `shadow-lg` → `shadow-xl` on hover): current pill buttons.
- **Nav** (`shadow-md` at rest, `shadow-lg` + `backdrop-blur-xl` once scrolled): the fixed top bar over translucent white.

Text halos `text-glow` and `text-glow-strong` exist for headline emphasis on dark grounds.

### Named Rules
**The Light Behind, Lift In Front Rule.** Atmosphere (orbs, mesh, glow) lives behind the content and never sits on top of text. Shadows belong to things you can press or open.

## Shapes

Soft geometry. Buttons and chips are full pills (`9999px`); cards, bands and images use generously rounded corners (16px, 24px on large hero/About photos at `md`+); inputs 12px; the compact nav button 10px. Borders are 1px hairlines in Heather Line (light) or white at 10–15% (dark). Recurring small forms: a 3px rounded accent bar or a 1px line that grows on hover, small 8px dots as list bullets, and oversized ghost numerals (8–10rem at 4% opacity) bleeding off card corners.

## Components

### Buttons
Confident and tactile.
- **Shape:** full pill (`9999px`).
- **Primary:** Amethyst Ink fill, white text, Poppins 500 at 1rem → 1.125rem, padding about 20px 32px (hero up to 28px 36px), `shadow-lg`, trailing arrow icon.
- **Hover / Focus:** fill to 90%, shadow grows to `shadow-xl`, arrow translates 4px right (300ms). Focus: 2px Amethyst Ink ring with 2px offset.
- **Nav CTA:** compact (40px high, 10px radius), Amethyst Ink, hover scales to 1.05 with a shadow.
- **Hero variant (`hero`):** Heather fill, Graphite text, semibold, for use on amethyst/dark grounds.
- **Text link:** Amethyst Ink, underline offset 4px, opacity or translate on hover.

### Chips
- **Certificate chip (footer):** pill, Paper Veil fill (6%), white 15% border, white 85% text, a check-badge icon; hover to 10% fill, 30% border, full white.
- **Category tag (blog):** pill, Amethyst Ink at 10% fill, Amethyst Ink text, 0.75rem medium.

### Cards / Containers
- **Situation card (light bento):** 16px radius, Heather Wash fill, Heather Line border at 70%, padding 28 → 40px, min-height 260–280px; a 3px gradient bar (Amethyst Ink → Heather → transparent) on the top edge; a short accent line at the bottom that extends to full width on hover; the card scales to 1.01 with a faint violet shadow.
- **Service card (on amethyst):** 16px radius, Paper Veil fill with `backdrop-blur-sm`, white 10% border, padding 28 → 40px, oversized ghost numeral top-right, lifts 4px on hover with the fill rising to 10%.
- **Callout band:** full-width 16px-radius Amethyst Ink block with a bold white statement on the left and a white/70% lede on the right.
- **Stat tile:** white, 16px radius, hairline border, `shadow-sm` → `shadow-md` on hover, lifts 4px; Stat number in Amethyst Ink, label in Graphite semibold, hint in Ash.
- **Benefit column (on graphite night):** no box; a 3px Amethyst Ink bar (grows from 40 to 72px on hover), Title in white, Body in white/60, columns divided by white/10 vertical rules.

### Inputs / Fields
- **Style:** 12px radius, 1px Heather Line border, white fill, padding 12px 16px; textarea min-height 140px, no resize.
- **Focus:** border shifts to Amethyst Ink (colour transition).
- **Error:** Signal Red message text below the field. Consent checkboxes sit in a 12px-radius box with a Heather Mist 20% fill.

### Navigation
Fixed top bar over translucent white (80% → 95% once scrolled, with blur and a deepening shadow). Logo left (40px high, scales 1.05 on hover); links in Poppins 500 at 0.875rem in Ash, hover to Amethyst Ink; an `EN` language link; the Amethyst Ink "Skontaktuj się" CTA on the right. Mobile: a hamburger opens a full-width white panel with stacked links and a full-width CTA.

### Numbered Row (signature)
The house way to present an argument: `01`–`04` in Amethyst Ink (Label weight) in a narrow left column, a Title and a Body description to the right, rows divided by Heather Line hairlines. Used for problems, steps and services; in Process it becomes a horizontal 4-up line with circle markers on desktop.

## Do's and Don'ts

### Do:
- **Do** open every section with eyebrow (Label, Amethyst Ink) → Headline (700, −0.025em, 1.08) → Lede (300, Ash).
- **Do** keep Amethyst Ink (`hsl(263 33% 35%)`) as the only CTA colour, on pill buttons with a shadow and a trailing arrow.
- **Do** put violet light behind sections: blurred Amethyst/Heather orbs at 7–20% opacity, `blur(120px)` or more, breathing over 12–16s.
- **Do** reveal content on scroll with `cubic-bezier(0.22, 1, 0.36, 1)`, 0.45–0.75s, 20–30px rise, staggered 0.08–0.1s, `once: true`.
- **Do** honour `prefers-reduced-motion`: disable ambient loops and reveal offsets (today only the hero CSS animations and the stats carousel do).
- **Do** alternate grounds Paper White → Amethyst band → Graphite Night (`#17131f`) to pace long pages.
- **Do** keep hero and above-the-fold text animations in CSS so the text is in the prerendered HTML.

### Don't:
- **Don't** introduce a second typeface or use italics outside article blockquotes.
- **Don't** use neutral black (`#000`) for dark sections; dark is Graphite Night.
- **Don't** place glows, particles or orbs over body text or let them reduce its contrast.
- **Don't** add a colour outside the violet family for UI accents; Signal Red is reserved for form errors.
- **Don't** use sharp (0px) corners on buttons, cards or inputs.
