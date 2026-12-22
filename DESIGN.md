---
name: VSRTech
description: Web and mobile apps built end to end, shown as a 3D VSR monogram with a browser, an iPhone and an Android phone in orbit.
colors:
  ground: "#060a09"
  ground-raised: "#08100e"
  surface: "#0b1412"
  surface-high: "#101b18"
  hairline: "rgba(150, 255, 214, 0.09)"
  hairline-strong: "rgba(150, 255, 214, 0.18)"
  text: "#eefaf5"
  text-muted: "#9cb4ab"
  text-faint: "#6f8780"
  emerald: "#10d98a"
  emerald-hover: "#34e6a0"
  teal: "#22d3ee"
  ink-on-accent: "#03140d"
  accent-from: "#2ff0a4"
  accent-mid: "#45e6c0"
  accent-to: "#6fe3f2"
  white-hover: "#ffffff"
  success-soft: "#7ff0bf"
  error-soft: "#ff9b8f"
  error-edge: "#ff7b6b"
  mockup-traffic-red: "#ff5f57"
  mockup-traffic-amber: "#febc2e"
  mockup-traffic-green: "#28c840"
  mockup-bezel-light: "#3c4d48"
  mockup-bezel-dark: "#141c1a"
  mockup-bezel-mid: "#2a3834"
  mockup-bezel-mini: "#1d2826"
  mockup-cutout: "#000000"
typography:
  display:
    fontFamily: "'Geist Variable', ui-sans-serif, sans-serif"
    fontSize: "clamp(2.75rem, 5.6vw, 5rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "'Geist Variable', ui-sans-serif, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 3.6rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  accent:
    fontFamily: "'Instrument Serif', ui-serif, Georgia, serif"
    fontSize: "1.1em"
    fontWeight: 400
    letterSpacing: "-0.02em"
  numeral:
    fontFamily: "'Instrument Serif', ui-serif, Georgia, serif"
    fontSize: "clamp(2.25rem, 3.6vw, 3rem)"
    fontWeight: 400
  step-title:
    fontFamily: "'Geist Variable', ui-sans-serif, sans-serif"
    fontSize: "clamp(1.5rem, 2.8vw, 2.15rem)"
    fontWeight: 600
    letterSpacing: "-0.035em"
  marquee:
    fontFamily: "'Geist Variable', ui-sans-serif, sans-serif"
    fontSize: "clamp(1.35rem, 2.2vw, 1.75rem)"
    fontWeight: 500
    letterSpacing: "-0.03em"
  hero-lede:
    fontFamily: "'Geist Variable', ui-sans-serif, sans-serif"
    fontSize: "clamp(1.075rem, 1.4vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.5
  title-lg:
    fontFamily: "'Geist Variable', ui-sans-serif, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 1.9rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "'Geist Variable', ui-sans-serif, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title-row:
    fontFamily: "'Geist Variable', ui-sans-serif, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 600
    letterSpacing: "-0.025em"
  title-sm:
    fontFamily: "'Geist Variable', ui-sans-serif, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 650
    letterSpacing: "-0.02em"
  question:
    fontFamily: "'Geist Variable', ui-sans-serif, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    letterSpacing: "-0.015em"
  lede:
    fontFamily: "'Geist Variable', ui-sans-serif, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "'Geist Variable', ui-sans-serif, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "'Geist Variable', ui-sans-serif, sans-serif"
    fontSize: "0.97rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Geist Variable', ui-sans-serif, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    letterSpacing: "-0.01em"
  chip-label:
    fontFamily: "'Geist Variable', ui-sans-serif, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 600
  field-label:
    fontFamily: "'Geist Variable', ui-sans-serif, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 600
  caption:
    fontFamily: "'Geist Variable', ui-sans-serif, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 400
rounded:
  sm: "10px"
  md: "12px"
  lg: "14px"
  window: "20px"
  panel: "22px"
  feature-box: "28px"
  pill: "999px"
  mockup-line: "3px"
  mockup-control: "6px"
  mockup-tile: "7px"
  mockup-block: "9px"
  mockup-mini-android: "16px"
  mockup-phone-android: "22px"
  mockup-mini-ios: "26px"
  mockup-phone-ios: "32px"
spacing:
  gutter: "1.25rem"
  gap: "1rem"
  section: "clamp(3.75rem, 7vw, 6.25rem)"
  section-head: "clamp(2rem, 3.5vw, 3rem)"
  band: "clamp(2.25rem, 4vw, 3.25rem)"
  split-gap: "clamp(2rem, 5vw, 4.5rem)"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.text}"
    textColor: "{colors.ink-on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.7rem"
    height: "54px"
  button-primary-hover:
    backgroundColor: "{colors.white-hover}"
    textColor: "{colors.ink-on-accent}"
  button-ghost:
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.7rem"
    height: "54px"
  panel:
    backgroundColor: "{colors.surface-high}"
    rounded: "{rounded.panel}"
  input:
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "0.8rem 1rem"
    height: "50px"
  chip:
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "0 1.1rem"
    height: "44px"
  tag:
    textColor: "{colors.text}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.7rem"
  faq-toggle:
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    size: "28px"
  faq-toggle-open:
    backgroundColor: "{colors.emerald}"
    textColor: "{colors.ink-on-accent}"
  nav-bar:
    textColor: "{colors.text}"
    height: "76px"
---

# Design System: VSRTech

## Overview

**Creative North Star: "The Orbit"**

A near-black, green-tinted night lit by one object: the VSR monogram in real 3D, with a browser window, an iPhone and an Android phone in orbit around it. It says the offer (web, iOS, Android, one developer at the centre) without inventing a product. The reference for level and structure is https://teste-funil-akane.vercel.app/, supplied by the user on 2026-12-22.

**Key characteristics**
- Dark, green-tinted ground. Emerald is the accent; teal is its partner in light.
- Every title carries one lit phrase in Instrument Serif italic; the rest is Geist, tight and heavy.
- Pale mint pill as the primary action, glowing emerald underneath.
- Each service has its own moving illustration. Nothing shows a fake product or fake data.
- Light reacts: it follows the cursor, runs around key borders and lights the process steps on scroll.

## Colors

- **Mist** (text): text, and the fill of primary buttons. Hover goes to white.
- **Signal Emerald** (emerald): ticks, bullets, step numerals, client names, checked and open states, focused fields, skip link.
- **Lit Teal** (teal): focus outline, the far end of glows, accent tiles inside mockups.
- **Deep Ink** (ink-on-accent): the only text color on Mist or emerald fills.
- **Accent text gradient** (accent-from, accent-mid, accent-to): the lit phrase of `h1` and `h2` only.
- **Brand gradient** (`--grad`, emerald to teal): the page progress bar.
- **Night Ground / Raised Ground**: page, and the tech band, audience box and footer.
- **Glass Low / High**: the two ends of the panel gradient.
- **Mint Hairline / Strong**: structural rules / interactive borders.
- **Sage / Lichen** (text-muted, text-faint): secondary copy / placeholders, legal line, steps not lit yet.
- **Status and mockup colors** stay in the form and inside device mockups.

**The Solid Action Rule.** Buttons are never filled with a gradient (user decision, 2026-12-20).

## Typography

- **Geist Variable** speaks and reads: headings at 600 with -0.035 to -0.04em tracking, body at 400.
- **Instrument Serif Italic** is the accent: the lit phrase in titles (1.1em of the title) and the process numerals. Never for body, buttons or labels.
- In `src/i18n/ui.ts` the lit phrase is written between asterisks, `'Projetos *entregues*'`, and rendered by `rich()`. One per title.
- **The Plain Head Rule.** A section head is a headline plus a lede. No uppercase kicker above it.

## Layout

- Container `min(100% - 2.5rem, 1200px)`. Section padding clamp(3.75rem, 7vw, 6.25rem). Card gap 1rem.
- Order: Hero (copy left, orbit right) → Services (two features + three illustrated cards) → Audience (one lit box) → Projects → Tech marquee → Process (five full-width rows) → FAQ (split) → Quote (split) → Footer.
- The orbit canvas is 20% wider than its column on each side so devices are never cut at the ends of their path.
- Breakpoints: 960px hero stacks; 900px services, FAQ and quote go to one column; 860px nav collapses and the audience box stacks; 760px process rows and footer; 520px hero buttons go full width.

## Elevation & Depth

Depth comes from light: tonal gradient, 1px mint hairline, 1px inner highlight on top, long soft drop.
- **Primary action:** `0 14px 38px -10px rgba(16,217,138,0.62)`, deeper on hover.
- **Beam** (`.beam`): a light running around a 1px border over 7s. Only on the nav CTA, the audience box and the quote form.
- **Spotlight** (`data-spot`): a 340px emerald light following the cursor inside a card.
- **Cursor light:** a very faint 640px emerald glow behind the pointer, fine pointers only.

## Shapes

12px inputs and the menu button; 14px art wells; 22px panels; 28px the audience box; pills for buttons, chips and tags. Mockups keep their own miniature radii.

**Logo:** the monogram alone, with no wordmark (user decision). A bright green squircle, `#22F09A` to `#10D98A` with a soft top highlight, and a 7-unit white monoline drawing V, S and R. Files in `marca/`.

## Components

- **Buttons:** 54px pill (small 42px). Primary is Mist with Deep Ink text; ghost is a strong hairline on 2% white. They lean toward the cursor and press to 0.97.
- **Orbit** (`src/components/hero3d/`): React Three Fiber, loaded after the page. Three rings, one turn every 30s, chips that follow each device and fade when it passes behind. It pauses off screen. A static SVG shows until it is ready and stays if WebGL is missing.
- **Service features:** a browser frame that resizes through desktop, tablet and phone; an iOS and an Android phone side by side.
- **Service glyphs:** a bezier curve being drawn (design), an app rising into the store grid (publishing), a version cycle (maintenance).
- **Projects:** panel with a 16:10 shot that tilts under the cursor. Until real screenshots exist, frames match the project's platforms and read "Print do projeto".
- **Tech marquee:** names at 1.35 to 1.75rem, no tiles, pauses on hover.
- **Process rows:** number, title, text. The rule under each row fills and the row lights as it reaches reading height (`--p`, set by `src/scripts/motion.ts`).
- **FAQ, form, navigation:** native `details` with animated height; 50px fields with an emerald focus halo and inline errors; 76px bar that frosts on scroll.

## Motion

- One curve, `cubic-bezier(0.16, 1, 0.3, 1)`. Titles enter word by word; other blocks rise 22px and fade.
- Illustrations run only while on screen (`data-play`).
- Reduced motion and `?estatico` show everything in its final state, with the 3D scene still.

## Do's and Don'ts

- **Do** keep web, iOS and Android as equal parts of the offer.
- **Do** give new sections one lit phrase and at most one moving object.
- **Don't** invent metrics, testimonials, client logos, prices or product screens.
- **Don't** fill buttons with a gradient, put white text on emerald, or add a third accent hue.
- **Don't** add a wordmark next to the monogram.
- **Don't** scale the orbit's wrapper with CSS: the canvas would measure the wrong size.
