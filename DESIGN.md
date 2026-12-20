---
name: VSRTech
description: Web and mobile apps built end to end, shown as an adaptive web window between an Android phone and an iPhone on a horizon of emerald light.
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
    fontFamily: "'Montserrat Variable', ui-sans-serif, sans-serif"
    fontSize: "clamp(2.4rem, 4.6vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "'Montserrat Variable', ui-sans-serif, sans-serif"
    fontSize: "clamp(2rem, 4.2vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title-lg:
    fontFamily: "'Montserrat Variable', ui-sans-serif, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2.1rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "'Montserrat Variable', ui-sans-serif, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 650
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  question:
    fontFamily: "'Montserrat Variable', ui-sans-serif, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    letterSpacing: "-0.01em"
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
    fontFamily: "'Montserrat Variable', ui-sans-serif, sans-serif"
    fontSize: "1rem"
    fontWeight: 650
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
  gap: "1.25rem"
  section: "clamp(3rem, 5.5vw, 4.75rem)"
  section-head: "clamp(2rem, 3.5vw, 3rem)"
  band: "clamp(2.5rem, 5vw, 4rem)"
  split-gap: "clamp(2rem, 5vw, 4.5rem)"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.emerald}"
    textColor: "{colors.ink-on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 1.6rem"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.emerald-hover}"
    textColor: "{colors.ink-on-accent}"
  button-primary-sm:
    backgroundColor: "{colors.emerald}"
    textColor: "{colors.ink-on-accent}"
    rounded: "{rounded.md}"
    padding: "0 1.15rem"
    height: "42px"
  button-ghost:
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 1.6rem"
    height: "52px"
  panel:
    backgroundColor: "{colors.surface-high}"
    rounded: "{rounded.panel}"
  card-outline:
    textColor: "{colors.text}"
    rounded: "{rounded.panel}"
    padding: "1.6rem 1.6rem 1.7rem"
  icon-well:
    textColor: "{colors.emerald}"
    rounded: "{rounded.md}"
    size: "44px"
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
  platform-chip:
    textColor: "{colors.text}"
    typography: "{typography.chip-label}"
    rounded: "{rounded.pill}"
    padding: "0 1rem"
    height: "38px"
  tag:
    textColor: "{colors.text}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.7rem"
  tech-tile:
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: "0 1.3rem"
    height: "54px"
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

**Creative North Star: "The Emerald Horizon"**

A near-black, green-tinted night in which the only light comes from the work itself. Emerald is the one chromatic voice: it fills the action you should take, ticks the facts, marks the selected state and glows under the product objects. Teal is its partner in light, never in chrome fills: it appears as the far end of glows, as the focus outline and as accent tiles inside device mockups. Everything else is dark glass with 1px mint hairlines. The page is the category standard for developer studios (dark ground, colored glow, device mockups), executed to the Raycast quality bar; the craft is in restraint on surfaces and precision in light.

Density is calm but information-rich, with tight vertical rhythm. The hero is centered; every other section is left-aligned, either as a headline-plus-lede head over content, or as a split (sticky head on the left, hairline-ruled list on the right). Persuasion comes from demonstration without invention: the hero shows an abstract web window whose six wireframe blocks rearrange themselves across three layouts, flanked by an Android phone and an iPhone drawn in each platform's own grammar. No mockup shows a fake product, fake data or fake numbers; it is structure in motion.

Type is Montserrat Variable for everything that speaks (headings, buttons, nav, questions, tiles), set heavy and tightly tracked, over Geist Variable for everything read in sentences. Icons are authored monoline (24px grid, 1.75 stroke, round caps); third-party technology and platform marks come from simple-icons as single-color glyphs.

**Key Characteristics:**
- Dark, green-tinted ground; emerald is the only chromatic accent in chrome, teal is reserved for light and focus.
- Solid emerald primary action with an inset highlight and an emerald under-glow; the gradient is decorative only.
- Dark glass panels with 1px mint hairlines and a top inner highlight; outline cards for secondary groupings.
- Glow is atmospheric: colored, blurred, and placed behind or under the product objects.
- Device mockups are a scoped sub-system with their own miniature scale, radii and hardware colors.
- Content arrives by a soft scroll reveal (rise, fade, de-blur); every motion degrades to its final state.

## Colors

One emerald accent and one teal light on a tinted near-black, with a neutral ramp of desaturated mint-greys.

### Primary
- **Signal Emerald** (emerald): The solid fill of every primary button and the skip link; the FAQ open-state toggle; tick and check icons; icon-well glyphs; extras bullets; client names on project rows; process node rings; focused field borders; checked chips; summary hover text; the text caret and required-field asterisk.
- **Emerald Lift** (emerald-hover): The primary button's hover fill only. Lighter, never darker: the button brightens toward the viewer.
- **Lit Teal** (teal): The focus-visible outline (2px, 3px offset), the hover underline on "Ver projeto" links, the cool half of auras and glows. In site chrome it never sits as a solid fill.
- **Deep Ink** (ink-on-accent): The only text color allowed on emerald fills.
- **The Brand Gradient** (`--grad`: `linear-gradient(100deg, emerald 0%, #19d6b8 55%, teal 100%)`): Decorative only. It draws the process progress line; the monogram squircle carries the same two stops at 135°; the hero horizon stroke runs emerald through Mist to teal.

### Neutral
- **Night Ground** (ground): Page background, scrollbar track, `theme-color`.
- **Raised Ground** (ground-raised): Band background for the tech marquee, process and footer; the knockout ring around process nodes.
- **Glass Low / Glass High** (surface / surface-high): The two ends of the panel gradient (180°, high to low). Glass Low also fills device screens and project-shot wells.
- **Mint Hairline** (hairline): Every structural divider, list rule and panel border.
- **Mint Hairline Strong** (hairline-strong): Borders on interactive or chip-like controls (inputs, chips, tags, platform chips, FAQ toggle, menu button) and the process line's unfilled track.
- **Mist** (text): Primary text and headings.
- **Sage** (text-muted): Ledes, body copy in cards and lists, FAQ answers, trust row, idle marquee glyphs.
- **Lichen** (text-faint): Optional-field markers, placeholders, the legal line, placeholder project art.

### Status
- **Success** (success-soft) and **Error** (error-soft for text, error-edge for borders): Form status and inline validation only.

### Mockup hardware (scoped)
- **Traffic lights** (mockup-traffic-red / amber / green): The three window-bar dots of the hero web window, nowhere else.
- **Bezel metal** (mockup-bezel-light / dark / mid): The 160° bezel gradient of the hero phones. **Mini bezel** (mockup-bezel-mini) is the 5px solid frame of the Services mini phones.
- **Cutout black** (mockup-cutout): Dynamic Island and punch-hole camera only.

### Named Rules
**The One Voice Rule.** Emerald is the only chromatic fill in the site's own chrome. Teal is light (glow, focus, link underline), not a surface. No third hue enters the chrome.

**The Solid Action Rule.** Primary buttons are solid emerald with Deep Ink text. Gradient-filled buttons are retired by user decision; the gradient lives only in decoration (process line, monogram, horizon).

**The Tinted Dark Rule.** Neutrals carry the green tint (ground `#060a09`, hairlines in `rgba(150,255,214,…)`). Pure grey or pure black is off-system, except as scoped mockup hardware.

**The Hardware Scope Rule.** Traffic-light dots, bezel metals and cutout black are device hardware. They live inside mockups only and are never borrowed for UI states, badges or decoration.

## Typography

**Display Font:** Montserrat Variable (fallback ui-sans-serif, sans-serif)
**Body Font:** Geist Variable (fallback ui-sans-serif, sans-serif)

**Character:** Montserrat is wide and geometric and is the brand voice, set heavy and tightly tracked so headlines feel engineered. Geist stays out of the way so long Portuguese copy reads cleanly.

### Hierarchy
- **Display** (700, clamp 2.4 to 4.25rem, 1.05, -0.04em, max 19ch, centered): The hero headline only.
- **Headline** (700, clamp 2 to 3.25rem, 1.08, -0.03em): Section `h2`, including the quote intro.
- **Title Large** (700, clamp 1.5 to 2.1rem): Service feature-panel titles; project titles run the same role at clamp 1.5 to 2rem.
- **Title** (650, 1.2rem, -0.02em): Process steps, service extras, audience rows, the marquee heading.
- **Question** (Montserrat 600, 1.0625rem, -0.01em): FAQ summaries.
- **Lede** (Geist 400, 1.125rem, Sage, max 36rem; hero max 40rem): The paragraph under each headline.
- **Body** (Geist 400, 1.0625rem, 1.6): Base text. `text-wrap: pretty` on paragraphs, `balance` on headings.
- **Body Small** (Geist 400, 0.97rem): Card and step descriptions, tick lists, the marquee sub. Extras bullet lists drop to 0.92rem.
- **Label** (Montserrat 650, 1rem, -0.01em): Buttons. Nav links use Montserrat 550 at 0.97rem; tech tiles use Montserrat 600 at 1rem.
- **Chip Label** (Geist 600, 0.92rem): Platform chips; the trust row uses the same size at 400 in Sage.
- **Field Label** (Geist 600, 0.92rem): Form labels and legends. Optional markers drop to 400 in Lichen.
- **Caption** (Geist, 0.8rem): Tags, legal line, error messages, mini-phone captions.

### Named Rules
**The Display-Speaks Rule.** Montserrat is for headings, buttons, nav, questions, tiles and numeric nodes. Geist is for everything a visitor reads in sentences.

**The Plain Head Rule.** A section head is a headline plus a lede, nothing above it. No uppercase kicker or eyebrow labels.

## Layout

- **Container:** `min(100% - 2.5rem, 1200px)`, centered, a 1.25rem gutter on small screens.
- **Section rhythm:** vertical padding clamp(3rem, 5.5vw, 4.75rem) on every content section; the section head is capped at 46rem with clamp(2rem, 3.5vw, 3rem) below it. The tech marquee band is slimmer, clamp(2.5rem, 5vw, 4rem). The hero opens at clamp(6.25rem, 10vh, 7.5rem) to clear the fixed nav.
- **Section order and shapes:** Hero (centered) → Tech marquee (Raised band) → Services (head + two-up feature panels + three extras) → Audience (split) → Projects (one row per project) → Process (Raised band, five columns on a line) → FAQ (split) → Quote (split, sticky intro) → Footer (Raised band).
- **The split:** 0.85fr / 1.15fr with clamp(2rem, 5vw, 4.5rem) gap; head on the left (sticky at 7rem for FAQ), a hairline-ruled list on the right. The quote grid uses 0.9fr / 1.1fr.
- **Grids:** feature duo 1fr 1fr and extras three-up, both at a 1.25rem gap; project rows 1.25fr / 1fr alternating image side; process repeat(5, 1fr) at 1.5rem.
- **Bands:** Raised Ground bands are bounded by top and bottom hairlines. Process adds a faint emerald radial from its top edge.
- **Fixed nav:** 76px, transparent at top, frosted after 12px of scroll; `scroll-padding-top: 88px`.
- **Breakpoints:**
  - 900px: feature duo, extras, splits, quote grid and process go to one column; sticky heads release; the process line turns vertical.
  - 860px: nav collapses to a menu button; project rows stack; the hero window drops its sidebar, goes near-square (aspect 1.05) and phones grow to 27% of the stage.
  - 760px: footer stacks.
  - 560 to 520px: paired fields, hero actions and submit go full width; the trust row stacks; phones at 30%.
- **Touch targets:** at least 44px for controls (chips, menu button, FAQ rows); buttons 42/52, inputs 50.

## Elevation & Depth

Depth comes from light, not lift. Surfaces separate from the ground through a tonal gradient, a 1px mint hairline, a 1px white inner highlight along the top edge, and a long soft black drop. The product objects (hero window, phones, service mockups) also emit colored glow, sourced by blurred emerald and teal auras behind them and a curved horizon line beneath. Secondary groupings (service extras, tech tiles) are flat outlines with a near-transparent white fill. Nothing uses hard offset shadows.

### Shadow Vocabulary
- **Panel rest** (`0 1px 0 rgba(255,255,255,0.04) inset, 0 24px 60px -30px rgba(0,0,0,0.8)`): Glass panels (service features, project rows, the form).
- **Primary action** (`inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -2px 0 rgba(3,20,13,0.18), 0 6px 20px -8px rgba(16,217,138,0.6)`): Primary buttons. Hover raises the highlight to 0.45 and the under-glow to `0 10px 26px -8px` at 0.7.
- **Product glow** (window: `0 0 22px` and `0 0 70px -6px` emerald at 0.4, plus `0 26px 90px -10px` teal at 0.35, over a 0.6-alpha mint border): The hero web window only.
- **Device glow** (`0 0 0 1px rgba(150,255,220,0.3)`, `0 30px 60px -20px` black at 0.9, `0 0 26px` teal at 0.35): The hero phones.
- **Demo lift glow** (`0 -10px 44px -14px` emerald at 0.55; teal at 0.55 with -40px on mini phones): Service mockups, which glow upward from their base.
- **Node glow** (`0 0 0 6px ground-raised, 0 0 24px -4px rgba(16,217,138,0.7)`): Process nodes; the ring cuts the line behind them.
- **Inset well** (`inset 0 0 0 1px rgba(16,217,138,0.25)` on an 8% emerald fill): Icon wells.
- **Field focus ring** (`0 0 0 4px rgba(16,217,138,0.16)`): Inputs on focus.

### Named Rules
**The Light-Source Rule.** Every glow has a visible source: an aura, the horizon, or the lit object itself. Glow never floats free on text or on plain cards.

**The Grain Rule.** Large gradient auras carry a masked fractal-noise overlay (opacity 0.14, overlay blend) to prevent banding.

## Shapes

Soft, product-like corners on a fixed ladder for the site: 10px for the focus outline and skip link; 12px for inputs, small buttons, icon wells and the menu button; 14px for primary and ghost buttons, project shots and tech tiles; 20px for the hero window; 22px for glass panels and outline cards. Pills are reserved for selectors and chip-like labels (form chips, platform chips, tags). Circles are reserved for process nodes and the FAQ toggle.

The monogram is a squircle (100-unit box, rx 27) filled with emerald-to-teal at 135°; inside it, a single 7-unit white monoline with round caps and joins draws V into S into R, plus a separate R leg. The one-color variant (`mono`) is an outline squircle (inset 3.5, rx 25, stroke 7) in `currentColor`, for light backgrounds. **Lockup:** monogram plus the word "Tech" only, in Montserrat 700 at 1.4rem, -0.035em, with a soft emerald drop-shadow under the mark. VSR is never repeated in the wordmark. Brand files live in `marca/`.

### Mockup sub-system (scoped)
Device mockups are drawn at miniature scale with their own radius ladder, used inside mockups only: 3px for skeleton text lines and tab glyphs; 6px for URL bar and app bar; 7px for sidebar items and icon tiles; 8 to 9px for mini cards and Services blocks; 10px for hero wireframe blocks; 12px for phone cards and feed rows. Phone silhouettes follow their platform: Android 22px outer / 17px screen (mini 16px), iPhone 32px outer / 27px screen (mini 26px). Screen radius is outer radius minus bezel. Skeleton text is drawn as 5 to 9px bars in Mist at 0.55 to 0.75 for titles and mint at 0.1 to 0.22 for lines.

## Components

### Buttons
Confident and solid; the primary is the brightest object in any viewport except the product window.
- **Shape:** gently rounded (14px; small 12px), 52px tall (small 42px), Montserrat 650 at 1rem (small 0.925rem), 1px transparent border.
- **Primary:** solid Signal Emerald, Deep Ink text, inset top highlight, inset bottom shade and an emerald under-glow. Optional trailing arrow at 18px.
- **Hover / Active / Focus:** fill brightens to Emerald Lift, lifts 1px, the under-glow deepens; the arrow nudges 3px right; active returns to 0. Transitions run 0.35s on the expo-out curve. Focus-visible is a 2px teal outline, 3px offset.
- **Ghost:** `rgba(255,255,255,0.015)` fill with a `rgba(220,255,240,0.22)` border; hover raises the border to 0.45 and the fill to 0.04.
- **Disabled / busy:** 0.55 opacity, `cursor: progress`, no lift.
- Paired hero actions have a 13rem minimum width.

### Chips
- **Form choice:** 44px pill, strong-hairline border, `rgba(3,8,7,0.5)` fill, Geist 500 at 0.95rem, over visually hidden native radios. Checked: emerald border and `rgba(16,217,138,0.14)` fill. Focus: teal outline on the chip. Invalid: error-edge border.
- **Platform chips** (hero Web / iOS / Android): passive 38px pills, strong-hairline border, `rgba(6,10,9,0.6)` fill with 8px backdrop blur, Chip Label type, a 17 to 18px glyph (authored monitor for Web, simple-icons Apple and Android).
- **Tags** (project platforms): passive pills, strong-hairline border, caption size, no fill.

### Cards / Containers
- **Glass Panel:** 22px corners; 180° gradient Glass High to Glass Low; Panel rest shadow; 1px Mint Hairline. Feature copy pads 1.75rem 2rem 2rem; project rows pad clamp(1rem, 2vw, 1.4rem). A feature panel's 260px art well sits above a hairline with a radial emerald under-light.
- **Outline Card** (service extras): 22px corners, 1px Mint Hairline, `rgba(255,255,255,0.012)` fill, no shadow; hover raises the border to strong and the fill to 0.025. Holds an icon well, a Title, a Body Small line and a bullet list with 5px emerald dots.
- **Icon Well:** 44px, 12px corners, emerald glyph at 22px on an 8% emerald fill with an inset emerald hairline at 0.25. Used for service extras and audience rows.
- **Tick list:** emerald check icons with Body Small text, opened by a hairline rule. Used in service features, the hero trust row and the quote points.

### Inputs / Fields
- **Style:** 50px minimum height, 12px radius, strong-hairline border, `rgba(3,8,7,0.6)` fill, Lichen placeholder. Textarea 130px minimum, vertical resize.
- **Hover:** border rises to `rgba(150,255,214,0.3)`.
- **Focus:** emerald border, the 4px emerald halo, fill deepens to 0.85. The native outline is removed only because this ring replaces it.
- **Error:** error-edge border plus an inline error-soft caption under the field; the first invalid field receives focus; status lives in a polite live region.

### Navigation
- Fixed 76px bar: logo lockup left, centered Montserrat links (2.2rem apart, Mist), a small primary CTA on the right.
- Scrolled state: `rgba(6,10,9,0.72)`, 14px blur, 140% saturate, hairline bottom.
- Under 860px: a 44px outlined menu button (menu and close icons, label swaps) opens a full-width sheet revealed by `clip-path` over 0.45s, with hairline-separated 1.15rem links and a full-width primary CTA; it closes on Escape or link click.

### FAQ (signature)
- Native `details`/`summary` on hairline rules. Summary is Question type, 1.3rem vertical padding, turns emerald on hover.
- Toggle: a 28px circle with a strong-hairline border holding a drawn plus (11px by 1.75px bars). Open: fills emerald with Deep Ink and the vertical bar rotates flat into a minus, 0.4s expo-out.
- Answer height animates 0 to auto over 0.45s (`interpolate-size: allow-keywords`, `::details-content`); answers are Sage with a 3rem right inset on wide screens.

### Tech Marquee
- Raised band with a Title heading and Sage sub on one baseline row, then a horizontally masked track (10% fade each side) of 54px tiles: 14px corners, Mint Hairline, `rgba(255,255,255,0.02)` fill, simple-icons glyph at 22px in Sage plus the name. Hover strengthens the border and turns the glyph emerald.
- Scrolls linearly over 38s and pauses on hover. Under reduced motion, the mask is dropped, the track wraps, and the duplicate track is removed.

### Process Timeline
- Five 44px numbered nodes (2px emerald ring, Raised Ground fill) on a 2px strong-hairline track. The gradient line (with a 14px emerald glow) fills it via `scaleX` over 1.6s once in view; vertical `scaleY` under 900px.

### Product Stage (signature)
- A stage up to 980px holds a web window (76% width, 1.72 aspect) between an Android phone (left) and an iPhone (right), each 17% of the stage, on a blurred emerald/teal aura, a full-bleed floor glow, and a curved SVG horizon (gradient stroke plus a blurred twin).
- **Web window:** traffic-light bar with a skeleton URL, a sidebar with the monogram and a sliding active item, and a canvas of six wireframe blocks (hero, three icon cards, chart, list) that morph across three layouts every 15s, chased by a cursor that clicks at each change. The chart line redraws every 5s.
- **Android:** punch-hole camera, top app bar (menu, title, avatar), a masked feed scrolling over 10s, a FAB, a Material navigation bar with a pill indicator, gesture handle.
- **iPhone:** Dynamic Island, large title, search field, three stacked cards that press in turn, a tab bar with a glowing emerald active glyph, home indicator.
- **Services mockups:** a container-query web frame that resizes 86% → 56% → 30% over 12s, regridding its tiles 3 → 2 → 1 columns with an emerald breakpoint pill; an iOS and an Android mini phone (116 by 200px) whose cards pop in sequence and which tilt ±2° on panel hover.

### Motion
- One spatial curve, `cubic-bezier(0.16, 1, 0.3, 1)`, for entrances, state changes and reveals. Mockup loops use a snappier `cubic-bezier(0.7, 0, 0.2, 1)` for layout jumps, or linear for scrolling.
- **Scroll reveal:** elements marked for reveal start at opacity 0, 28px down, 6px blur, and settle over 0.9s, staggered by 90ms per step. Content is visible by default; hiding is armed only when JS adds `js-reveal` to the root.
- **Hero entrance:** headline, lede, actions, trust row, stage and chips rise 22px from an 8px blur over 1s, staggered 110ms plus 80ms. The aura powers on over 1.8s and the horizon draws over 1.8s after 0.4s.
- **Static mode:** the `?estatico` query skips arming, so the page renders without entrance animations (for screenshots).
- **Reduced motion:** reveal is never armed; all animations and transitions collapse to 0.001ms with one iteration, and smooth scroll is off. Everything is legible in its final state.

## Do's and Don'ts

### Do:
- **Do** fill primary actions with solid Signal Emerald, Deep Ink text, the inset highlight/shade and the emerald under-glow; brighten to Emerald Lift on hover.
- **Do** keep the Brand Gradient for decoration only: the process line, the monogram, the horizon.
- **Do** build primary surfaces as dark glass (panel gradient, 1px Mint Hairline, top inner highlight, long soft drop) and secondary groupings as flat outline cards.
- **Do** give every glow a source (aura, horizon, or the lit object) and add grain to large gradient fields.
- **Do** draw mockups as abstract structure in motion (skeleton bars, wireframe blocks), in each platform's real grammar: Dynamic Island, large title and tab bar for iOS; punch-hole, top app bar, FAB and pill nav indicator for Android.
- **Do** keep mockup radii, miniature sizes and hardware colors inside the mockup sub-system.
- **Do** keep Web, iOS and Android as equal halves wherever the offer is shown.
- **Do** draw new icons on the 24px grid with a 1.75 stroke and round caps, inline, in `currentColor`; use simple-icons only for third-party technology and platform marks, in a single color.
- **Do** use the expo-out curve and make every animation degrade to its final state under reduced motion and `?estatico`.
- **Do** keep controls at least 44px tall with a visible teal focus-visible outline.
- **Do** mark missing project imagery as an explicit placeholder (the monogram on a faint 48px grid with "Print do projeto") until real screenshots exist.

### Don't:
- **Don't** fill buttons with the gradient.
- **Don't** invent commercial claims: no metrics, client logos, testimonials, prices or team size that were not supplied, and no fake product screens or fake data inside mockups.
- **Don't** introduce another accent hue in the site chrome, or use teal as a chrome fill.
- **Don't** borrow traffic-light colors, bezel metals or pure black outside device mockups.
- **Don't** put white text on emerald.
- **Don't** use hard offset shadows, flat untinted grey surfaces, or pure black panels.
- **Don't** use icon fonts, emoji, or multicolor brand logos.
- **Don't** add small uppercase kicker or eyebrow labels above section headlines.
- **Don't** repeat "VSR" next to the monogram; the lockup is monogram plus "Tech".
- **Don't** let glow wash behind body text. Auras sit under product objects and fade before copy.
