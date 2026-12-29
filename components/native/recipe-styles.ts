// The site's design recipe, compiled into the stylesheet of every page.
//
// This file is the palette, the type scale and the controls of Vibe Motion as
// plain CSS: :root tokens, the base layer, and the components the pages share.
// It is not a framework and it paints no page on its own — each page writes its
// own markup and its own composition, and reaches for these tokens.
//
// The recipe is the design's own visual language, and the pages are free to
// build on it: they may reuse a component as it stands, or write their own
// that still uses the palette, type and spacing tokens below, so the site keeps
// one look across pages. The build fails on a page that introduces a second
// accent hue, a gradient, a second typeface or a second button fill.

export const recipeStyles = /* css */ `
:root {
  /* ── colour ────────────────────────────────────────────────
     The design's own palette: a near-black ink ground, one orange signal
     colour, and the greys between. There is no second accent and no gradient
     anywhere in the system — the checkerboard stage and the type scale carry
     the identity, and colour marks only what the visitor can act on. */
  --ink: #0d1220;                 /* ground */
  --surface: #151c2e;             /* panels, cards */
  --surface-2: #1e2740;           /* raised rows, hover, the stage field */
  --line: #2a3450;                /* hairlines between rows and groups */
  --text: #eef2f8;
  --text-muted: #9ba7be;
  --accent: #ff6a3d;              /* the one filled colour */
  --accent-ink: #0d1220;          /* ink for any text on an accent-ground surface (6.6:1 on --accent) */
  --accent-dim: #d1512b;          /* the accent pressed */
  /* Ink on the pressed ground is its own token: #d1512b is lighter than the
     page ink can carry at 4.5:1 (#0d1220 reaches only 4.4:1), so the pair that
     paints the pressed surface is black-on-#d1512b = 4.9:1, set on the surface
     in every state. Ground and ink are always a pair, never one inherited. */
  --accent-on-dim: #000000;
  --danger: #ff8f8f;
  --ok: #7ee2a8;
  --focus: #ffd9cc;               /* focus ring, a tint of the accent */

  /* ── type ──────────────────────────────────────────────────
     Two families and one monospace for the times and counters. One size per
     level across the site: display, h2, h3, body, small. */
  --font-display: "Instrument Serif", Georgia, "Times New Roman", serif;
  --font-body: "Archivo", "Helvetica Neue", Arial, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;

  --fs-display: 64px;
  --fs-h2: 36px;
  --fs-h3: 22px;
  --fs-body: 18px;
  --fs-small: 15px;
  --fs-mono: 14px;

  --lh-display: 1.05;
  --lh-heading: 1.3;
  --lh-body: 1.6;
  --lh-small: 1.5;

  /* ── space & measure ─────────────────────────────────────── */
  --container: 1152px;
  --measure: 68ch;
  --measure-wide: 92ch;
  --gutter: 24px;
  --section-gap: 96px;
  --section-gap-tight: 64px;

  /* ── radius ────────────────────────────────────────────────
     Nested corners: an inner element's radius is the outer one less its
     padding, so the two read as one shape. */
  --r-btn: 8px;
  --r-panel: 14px;
  --r-pill: 999px;

  /* ── controls ────────────────────────────────────────────── */
  --btn-h: 48px;
  --btn-h-sm: 40px;
  --tap: 44px;
}

/* ── base ───────────────────────────────────────────────────── */
* { box-sizing: border-box; }

/* One reading rhythm for every reading block on the site: body, small and
   lead copy all clear 1.4:1 so the lines breathe (CJK keeps 1.5). */
p,
li,
dd,
dt,
figcaption,
blockquote,
label,
input,
textarea,
select,
legend,
caption,
th {
  line-height: var(--lh-body);
}

/* One wrap rule for every block of copy: headings and leads balance their
   lines, body copy and list items use the prettier rag. */
h1,
h2,
h3,
h4,
h5,
h6,
.lead,
.vm-hero-lede,
.vm-page-lede,
.vm-section-head {
  text-wrap: balance;
}

p,
li,
dd,
figcaption,
blockquote {
  text-wrap: pretty;
}

html {
  -webkit-text-size-adjust: 100%;
  scroll-behavior: smooth;
  /* The recipe's palette is a near-black ground with light ink; the pages set
     no scheme of their own, so the UA must not paint its default white canvas
     under it (light-on-light at 1.12:1 on the live preview, 2026-12-09). */
  color-scheme: dark;
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}

body.vm-page {
  margin: 0;
  background: var(--ink);
  color: var(--text);
  font-family: var(--font-body);
  font-size: var(--fs-body);
  line-height: var(--lh-body);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

h1, h2, h3, h4 {
  font-family: var(--font-display);
  font-weight: 400;
  line-height: var(--lh-heading);
  letter-spacing: -0.01em;
  margin: 0;
  text-wrap: balance;
}

p { margin: 0; text-wrap: pretty; }

a {
  color: var(--text);
  text-decoration-color: color-mix(in srgb, var(--accent) 55%, transparent);
  text-underline-offset: 3px;
}
a:hover { text-decoration-color: var(--accent); }

:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 3px;
  border-radius: 4px;
}

img, svg, video { max-width: 100%; display: block; }

table { border-collapse: collapse; width: 100%; }

/* numbers that compare read as a column of the same width */
.tabular { font-variant-numeric: tabular-nums; }
.mono { font-family: var(--font-mono); font-size: var(--fs-mono); }

/* ── layout ─────────────────────────────────────────────────── */
.container {
  width: 100%;
  max-width: var(--container);
  margin-inline: auto;
  padding-inline: var(--gutter);
}

/* Long approved copy set as headed blocks so a reader can scan it: the words
   are the copy's own, the heading is one of its own phrases. One reading
   measure for every paragraph on the page. */
.section-body,
.section-part p { max-width: var(--measure); }

.section-part h3 { margin-block: 1.6rem 0.4rem; }

/* One vertical rhythm, from one token, everywhere: same-level sections are
   spaced apart only by this padding-block, which carries the room above their
   content as well as below it. Nothing else opens a section — no own margin,
   no extra padding-block, no min-height (the room above content ran 1px, 49px
   and 96px; the room between sections ran 94px to 618px). */
.section { padding-block: var(--section-gap); }
.section + .section { margin-block-start: 0; }
/* The one deliberate exception: the proof band sits between the hero and the
   first section and is content, not a pair member — it keeps no top padding,
   so the room above it comes from the hero, exactly as every other section
   takes its room from the section before it. */
.vm-proof { padding-block-start: 0; }
/* Sections that open with a rule get it from this, never from their own
   padding: one opening on the whole page. */
.section--ruled {
  border-top: 1px solid var(--line);
}
/* One reading measure and one heading measure across every page: 544px
 * blocks. Both sit at the container's left edge (x=0 inside the 1152px
 * container), so their right edges line up. */
.section-head,
.prose,
.lede,
.vm-page-lede { max-width: 544px; }
.section-head h2 { font-size: var(--fs-h2); }
.section-head p {
  margin-top: 12px;
  color: var(--text-muted);
  font-size: var(--fs-body);
}

.eyebrow {
  font-family: var(--font-body);
  font-size: var(--fs-small);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent);
  margin: 0 0 14px;
}

.lede {
  font-size: var(--fs-body);
  color: var(--text-muted);
}

.prose p + p { margin-top: 1em; }
.prose h3 { font-size: var(--fs-h3); margin-top: 1.8em; }
.prose ul, .prose ol { margin: 1em 0; padding-inline-start: 1.3em; }
.prose li + li { margin-top: 0.5em; }
.prose strong { font-weight: 700; color: var(--text); }

/* ── buttons ──────────────────────────────────────────────────
   One primary fill for the whole site (the accent), one outlined secondary,
   one quiet link. A button is a filled or outlined box with padding and at
   least 40px of height; the primary keeps its shape through every state. */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: var(--btn-h);
  padding: 0 22px;
  border-radius: var(--r-btn);
  border: 1px solid transparent;
  font-family: var(--font-body);
  font-size: 16px;
  font-weight: 700;
  line-height: 1.2;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.16s ease, border-color 0.16s ease,
    color 0.16s ease, transform 0.06s ease;
}

/* primary: the only filled accent button on a screen.
   The ink is set ON the surface that paints the ground, in every state, so the
   label can never inherit a colour from a section of the other lightness
   (the live preview measured #505561 ink on a #73372c ground, 1.21:1).
   Every state pair is AA on its own ground: #0d1220 on --accent 6.6:1,
   #000000 on --accent-dim 4.9:1. */
.btn--primary {
  background-color: var(--accent);
  color: var(--accent-ink);
}
.btn--primary:hover {
  background-color: var(--accent-dim);
  color: var(--accent-on-dim);
}
.btn--primary:active {
  background-color: var(--accent-dim);
  color: var(--accent-on-dim);
  transform: translateY(1px);
}

/* not ready: same shape and hue, quieter, still pressable.
   Both are set on the surface: ground and ink are one pair
   (#000000 on #d1512b, 4.9:1) whatever any ancestor colour says. */
.btn--primary[aria-disabled="true"] {
  background-color: var(--accent-dim);
  color: var(--accent-on-dim);
  cursor: not-allowed;
}
.btn--primary[aria-disabled="true"]:active { transform: none; }

/* secondary: outlined, quiet */
.btn--secondary {
  background: transparent;
  color: var(--text);
  border-color: var(--line);
}
.btn--secondary:hover {
  border-color: var(--accent);
  color: var(--accent);
}
.btn--secondary:active { transform: translateY(1px); }

/* working */
.btn--busy { cursor: progress; }
.btn--busy::after {
  content: "";
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid currentColor;
  border-top-color: transparent;
  animation: vm-spin 0.7s linear infinite;
}
@keyframes vm-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .btn--busy::after { animation: none; border-top-color: currentColor; opacity: 0.6; }
}

/* a quiet action set as text, not a button */
.link-quiet {
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  color: var(--text-muted);
  font-size: var(--fs-small);
  text-decoration: underline;
  text-decoration-color: var(--line);
  text-underline-offset: 3px;
}
.link-quiet:hover { color: var(--accent); text-decoration-color: var(--accent); }

/* ── form fields ─────────────────────────────────────────────── */
.field { display: grid; gap: 8px; }
.field > label {
  font-size: var(--fs-small);
  font-weight: 700;
  color: var(--text);
}
.field .hint { font-size: var(--fs-small); color: var(--text-muted); }
.field .err { font-size: var(--fs-small); color: var(--danger); }

.input,
.textarea,
.select {
  width: 100%;
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--line);
  border-radius: var(--r-btn);
  padding: 12px 14px;
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.5;
  transition: border-color 0.16s ease, background-color 0.16s ease;
}
.input:hover, .textarea:hover, .select:hover { border-color: color-mix(in srgb, var(--accent) 50%, var(--line)); }
.input:focus, .textarea:focus, .select:focus {
  outline: none;
  border-color: var(--accent);
  background: var(--surface-2);
}
.input::placeholder, .textarea::placeholder { color: color-mix(in srgb, var(--text-muted) 70%, transparent); }
.textarea { min-height: 132px; resize: vertical; }
.select {
  appearance: none;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1.5 6 6.5 11 1.5' fill='none' stroke='%239ba7be' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/></svg>");
  background-repeat: no-repeat;
  background-position: right 14px center;
  padding-right: 40px;
}
[aria-invalid="true"] { border-color: var(--danger); }

/* ── surfaces ───────────────────────────────────────────────── */
.panel {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--r-panel);
  padding: clamp(20px, 3vw, 32px);
}

/* the checkerboard stage: the design's signature texture */
.checker {
  background-color: var(--surface-2);
  background-image:
    linear-gradient(45deg, rgba(255, 255, 255, 0.05) 25%, transparent 25%),
    linear-gradient(-45deg, rgba(255, 255, 255, 0.05) 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, rgba(255, 255, 255, 0.05) 75%),
    linear-gradient(-45deg, transparent 75%, rgba(255, 255, 255, 0.05) 75%);
  background-size: 32px 32px;
  background-position: 0 0, 0 16px, 16px -16px, -16px 0;
}

.tape {
  position: absolute;
  top: -10px;
  left: 18px;
  transform: rotate(-2.5deg);
  background: color-mix(in srgb, var(--accent) 88%, #fff);
  color: var(--accent-ink);
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.04em;
  padding: 4px 12px;
  border-radius: 2px;
}

/* ── motion ─────────────────────────────────────────────────── */
@keyframes vm-rise {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}
@keyframes vm-pop {
  from { opacity: 0; transform: scale(0.96); }
  to { opacity: 1; transform: scale(1); }
}
.rise { animation: vm-rise 0.5s cubic-bezier(0.2, 0.7, 0.3, 1) both; }
.pop { animation: vm-pop 0.45s cubic-bezier(0.2, 0.7, 0.3, 1) both; }

@media (prefers-reduced-motion: reduce) {
  .rise, .pop { animation: none; }
  .btn { transition: none; }
}

/* ── utility ────────────────────────────────────────────────── */
.sr-only {
  position: absolute;
  width: 1px; height: 1px;
  padding: 0; margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
.stack { display: grid; gap: 16px; }
.row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
`;

export default recipeStyles;
