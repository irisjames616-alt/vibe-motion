// Vibe Motion — the site's visual recipe, written by the design stage and owned
// by the site's engineer from then on. PageRenderer links it in every page's
// <head>; the platform ships no stylesheet of its own, so every rule the site
// shows lives here or in app/globals.css.

export const recipeStyles = `
:root {
  --vm-bg: #f7f7f9;
  --vm-paper: #ffffff;
  --vm-paper-alt: #f1f1f5;
  --vm-ink: #171721;
  --vm-ink-soft: #5b5b6b;
  --vm-rule: #dcdce4;
  --vm-rule-strong: #a9a9b8;
  --vm-accent: #3b34ec;
  --vm-accent-deep: #2a24c0;
  --vm-accent-wash: #ecebff;
  --vm-accent-soft: #a9a5ff;
  --vm-on-accent: #ffffff;
  --vm-radius: 0px;
  --vm-gap: 24px;
  --vm-section: 96px;
  --vm-max: 1200px;
  --vm-measure: 74ch;
  --vm-ease: cubic-bezier(0.16, 1, 0.3, 1);
  --vm-fast: 150ms;
  --vm-mid: 400ms;
  --vm-slow: 600ms;
  --vm-font-display: var(--font-archivo, "Archivo", system-ui, sans-serif);
  --vm-font-text: var(--font-inter, "Inter", system-ui, sans-serif);
}

.vm-page {
  background: var(--vm-bg);
  color: var(--vm-ink);
  font-family: var(--vm-font-text);
  font-size: 17px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

.vm-page h1,
.vm-page h2,
.vm-page h3 {
  font-family: var(--vm-font-display);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
  text-wrap: balance;
}

.vm-page p { text-wrap: pretty; }

/* ---------- skip link ---------- */
.vm-skip {
  position: absolute;
  left: 16px;
  top: -64px;
  z-index: 100;
  background: var(--vm-accent);
  color: var(--vm-on-accent);
  padding: 12px 18px;
  font-weight: 700;
  text-decoration: none;
  transition: top var(--vm-fast) var(--vm-ease);
}
.vm-skip:focus { top: 12px; }

/* ---------- buttons ---------- */
.vm-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 48px;
  padding: 12px 24px;
  border: 1px solid transparent;
  border-radius: var(--vm-radius);
  font-family: var(--vm-font-text);
  font-size: 16px;
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--vm-fast) var(--vm-ease),
    color var(--vm-fast) var(--vm-ease),
    border-color var(--vm-fast) var(--vm-ease),
    transform var(--vm-fast) var(--vm-ease);
}
.vm-btn:focus-visible {
  outline: 3px solid var(--vm-accent);
  outline-offset: 2px;
}
.vm-btn:active { transform: translateY(1px); }

.vm-btn--primary {
  background: var(--vm-accent);
  color: var(--vm-on-accent);
  border-color: var(--vm-accent);
}
.vm-btn--primary:hover {
  background: var(--vm-accent-deep);
  border-color: var(--vm-accent-deep);
}

.vm-btn--secondary {
  background: var(--vm-paper);
  color: var(--vm-ink);
  border-color: var(--vm-ink);
}
.vm-btn--secondary:hover {
  background: var(--vm-ink);
  color: var(--vm-paper);
}

.vm-btn--quiet {
  background: transparent;
  color: var(--vm-ink);
  border-color: var(--vm-rule-strong);
}
.vm-btn--quiet:hover {
  border-color: var(--vm-ink);
  background: var(--vm-paper-alt);
}

.vm-btn--small {
  min-height: 40px;
  padding: 8px 16px;
  font-size: 15px;
}

.vm-link-quiet {
  color: var(--vm-accent);
  font-weight: 600;
  text-underline-offset: 3px;
  text-decoration-thickness: 2px;
}
.vm-link-quiet:hover { color: var(--vm-accent-deep); }

.vm-soldout {
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  padding: 12px 24px;
  border: 1px dashed var(--vm-rule-strong);
  color: var(--vm-ink-soft);
  font-size: 15px;
  font-weight: 600;
}

/* ---------- header ---------- */
.vm-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: var(--vm-paper);
  border-bottom: 1px solid var(--vm-rule);
}
.vm-header__inner {
  max-width: var(--vm-max);
  margin: 0 auto;
  padding: 14px 24px;
  display: flex;
  align-items: center;
  gap: 28px;
}
.vm-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--vm-ink);
  flex: 0 0 auto;
}
.vm-brand__mark {
  width: 28px;
  height: 28px;
  flex: 0 0 auto;
}
.vm-brand__word {
  font-family: var(--vm-font-display);
  font-weight: 700;
  font-size: 19px;
  letter-spacing: -0.02em;
  white-space: nowrap;
}
.vm-nav {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 auto;
}
.vm-nav a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 12px;
  color: var(--vm-ink-soft);
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  border-bottom: 2px solid transparent;
}
.vm-nav a:hover { color: var(--vm-ink); }
.vm-nav a[aria-current="page"] {
  color: var(--vm-ink);
  border-bottom-color: var(--vm-accent);
}
.vm-header__end {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 0 0 auto;
}
.vm-burger {
  display: none;
  width: 48px;
  height: 48px;
  align-items: center;
  justify-content: center;
  background: var(--vm-paper);
  border: 1px solid var(--vm-ink);
  color: var(--vm-ink);
  cursor: pointer;
}
.vm-burger:focus-visible { outline: 3px solid var(--vm-accent); outline-offset: 2px; }
.vm-drawer {
  display: none;
  border-top: 1px solid var(--vm-rule);
  background: var(--vm-paper);
  padding: 12px 24px 20px;
}
.vm-drawer a {
  display: block;
  min-height: 48px;
  line-height: 48px;
  color: var(--vm-ink);
  font-weight: 600;
  text-decoration: none;
  border-bottom: 1px solid var(--vm-rule);
}
.vm-drawer a[aria-current="page"] { color: var(--vm-accent); }

@media (max-width: 860px) {
  .vm-nav { display: none; }
  .vm-header__inner { gap: 12px; }
  .vm-burger { display: inline-flex; }
  .vm-drawer[data-open="true"] { display: block; }
}

/* ---------- footer ---------- */
.vm-footer {
  background: var(--vm-paper);
  border-top: 1px solid var(--vm-rule);
  margin-top: var(--vm-section);
  padding: 56px 0 40px;
}
.vm-footer__inner {
  max-width: var(--vm-max);
  margin: 0 auto;
  padding: 0 24px;
}
.vm-footer__grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1fr;
  gap: var(--vm-gap);
}
.vm-footer__col h3 {
  font-family: var(--vm-font-text);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--vm-ink-soft);
  margin: 0 0 14px;
}
.vm-footer__col ul { list-style: none; margin: 0; padding: 0; }
.vm-footer__col li { margin-bottom: 4px; }
.vm-footer__col a {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  color: var(--vm-ink);
  font-size: 16px;
  text-decoration: none;
}
.vm-footer__col a:hover { color: var(--vm-accent); text-decoration: underline; text-underline-offset: 3px; }
.vm-footer__smallprint {
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid var(--vm-rule);
  color: var(--vm-ink-soft);
  font-size: 15px;
  max-width: var(--vm-measure);
}
.vm-footer__smallprint p { margin: 0 0 10px; }
.vm-footer__legal {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 18px;
}
.vm-footer__legal a {
  color: var(--vm-ink-soft);
  font-size: 15px;
  min-height: 40px;
  display: inline-flex;
  align-items: center;
}
.vm-footer__legal a:hover { color: var(--vm-accent); }

@media (max-width: 860px) {
  .vm-footer__grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 480px) {
  .vm-footer__grid { grid-template-columns: 1fr; }
}

/* ---------- sections ---------- */
.vm-section {
  max-width: var(--vm-max);
  margin: 0 auto;
  padding: 0 24px;
}
.vm-section + .vm-section { margin-top: var(--vm-section); }
.vm-section__head { max-width: 64ch; margin-bottom: 40px; }
.vm-section__head h2 {
  font-size: 34px;
  margin: 0 0 14px;
}
.vm-section__head p {
  margin: 0;
  color: var(--vm-ink-soft);
  font-size: 18px;
  max-width: var(--vm-measure);
}
.vm-lead {
  font-size: 20px;
  line-height: 1.55;
  color: var(--vm-ink-soft);
  max-width: var(--vm-measure);
  margin: 0;
}
.vm-eyebrowless { margin: 0 0 16px; }

/* ---------- home first screen ---------- */
.vm-hero {
  max-width: var(--vm-max);
  margin: 0 auto;
  padding: 56px 24px 0;
}
.vm-hero h1 {
  font-size: clamp(38px, 5vw, 56px);
  margin: 0 0 18px;
  max-width: 20ch;
}
.vm-hero__lede {
  font-size: 20px;
  line-height: 1.55;
  color: var(--vm-ink-soft);
  max-width: 62ch;
  margin: 0;
}
.vm-hero__field {
  margin-top: 40px;
  background: var(--vm-paper);
  border: 1px solid var(--vm-rule-strong);
  padding: 28px;
}
@media (max-width: 640px) {
  .vm-hero { padding-top: 32px; }
  .vm-hero__field { padding: 20px; }
}

/* ---------- tool ---------- */
.vm-tool { display: block; }
.vm-tool__form { display: flex; flex-direction: column; gap: 18px; }
.vm-field { display: flex; flex-direction: column; gap: 8px; }
.vm-field > label,
.vm-field__label {
  font-size: 15px;
  font-weight: 700;
  color: var(--vm-ink);
}
.vm-field__hint {
  font-size: 14px;
  color: var(--vm-ink-soft);
  margin: 0;
}
.vm-textarea,
.vm-select,
.vm-input {
  width: 100%;
  min-height: 48px;
  padding: 12px 14px;
  background: var(--vm-paper);
  color: var(--vm-ink);
  border: 1px solid var(--vm-rule-strong);
  border-radius: var(--vm-radius);
  font-family: var(--vm-font-text);
  font-size: 16px;
  line-height: 1.5;
}
.vm-textarea { min-height: 112px; resize: vertical; }
.vm-textarea:focus,
.vm-select:focus,
.vm-input:focus {
  outline: 3px solid var(--vm-accent);
  outline-offset: 1px;
  border-color: var(--vm-accent);
}
.vm-select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9' viewBox='0 0 14 9'%3E%3Cpath d='M1 1l6 6 6-6' fill='none' stroke='%23171721' stroke-width='2'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  padding-right: 40px;
  cursor: pointer;
}
.vm-select:hover { border-color: var(--vm-ink); }

.vm-tool__row {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 18px;
}
.vm-tool__row .vm-field { flex: 1 1 220px; }
.vm-tool__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: center;
}
.vm-tool__actions .vm-btn--primary { flex: 1 1 240px; min-height: 52px; }

.vm-tool__status {
  font-size: 15px;
  color: var(--vm-ink-soft);
  margin: 0;
  min-height: 22px;
}

.vm-tool__error {
  border-left: 3px solid var(--vm-accent);
  background: var(--vm-accent-wash);
  padding: 12px 16px;
  font-size: 15px;
  color: var(--vm-ink);
  margin: 0;
}

/* progress */
.vm-progress {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.vm-progress__track {
  height: 8px;
  background: var(--vm-paper-alt);
  border: 1px solid var(--vm-rule);
  overflow: hidden;
}
.vm-progress__bar {
  height: 100%;
  background: var(--vm-accent);
  width: 0%;
  transition: width var(--vm-mid) var(--vm-ease);
}
.vm-progress__label {
  font-size: 15px;
  color: var(--vm-ink);
  font-weight: 600;
}

/* result stage */
.vm-stage {
  margin-top: 24px;
  border: 1px solid var(--vm-rule-strong);
  background: var(--vm-paper);
}
.vm-stage__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--vm-rule);
  background: var(--vm-paper-alt);
}
.vm-stage__title {
  font-family: var(--vm-font-display);
  font-weight: 700;
  font-size: 16px;
  margin: 0;
}
.vm-stage__meta {
  font-size: 14px;
  color: var(--vm-ink-soft);
  margin: 0;
  font-variant-numeric: tabular-nums;
}
.vm-stage__viewport {
  position: relative;
  padding: 20px;
  background: var(--vm-paper);
}
.vm-checker {
  width: 100%;
  aspect-ratio: 16 / 9;
  display: block;
  background-color: #ffffff;
  background-image:
    linear-gradient(45deg, #e4e4ec 25%, transparent 25%),
    linear-gradient(-45deg, #e4e4ec 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, #e4e4ec 75%),
    linear-gradient(-45deg, transparent 75%, #e4e4ec 75%);
  background-size: 24px 24px;
  background-position: 0 0, 0 12px, 12px -12px, -12px 0;
  border: 1px solid var(--vm-rule);
}
.vm-stage__controls {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  padding: 14px 16px;
  border-top: 1px solid var(--vm-rule);
  background: var(--vm-paper-alt);
}
.vm-stage__controls .vm-btn { flex: 0 1 auto; }
.vm-stage__controls .vm-btn--primary { flex: 1 1 200px; }
.vm-stage[data-state="result"] .vm-checker {
  animation: vm-rise var(--vm-slow) var(--vm-ease) both;
}
@keyframes vm-rise {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .vm-stage[data-state="result"] .vm-checker { animation: none; }
  .vm-btn, .vm-progress__bar { transition: none; }
}

/* ---------- cards / points ---------- */
.vm-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--vm-gap);
}
.vm-card {
  background: var(--vm-paper);
  border: 1px solid var(--vm-rule);
  padding: 24px;
}
.vm-card h3 { font-size: 19px; margin: 0 0 10px; }
.vm-card p { margin: 0; color: var(--vm-ink-soft); font-size: 16px; }
.vm-card--accent {
  background: var(--vm-accent);
  border-color: var(--vm-accent);
  color: var(--vm-on-accent);
}
.vm-card--accent h3, .vm-card--accent p { color: var(--vm-on-accent); }

.vm-points { list-style: none; margin: 0; padding: 0; display: grid; gap: 18px; }
.vm-points li { padding-left: 0; }
.vm-points strong { display: block; font-size: 17px; margin-bottom: 4px; }
.vm-points span { color: var(--vm-ink-soft); font-size: 16px; }

/* ---------- pricing ---------- */
.vm-tiers {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--vm-gap);
  align-items: stretch;
}
.vm-tier {
  display: flex;
  flex-direction: column;
  background: var(--vm-paper);
  border: 1px solid var(--vm-rule);
  padding: 26px 24px;
}
.vm-tier--featured {
  background: var(--vm-accent);
  border-color: var(--vm-accent);
  color: var(--vm-on-accent);
}
.vm-tier--muted { background: var(--vm-paper-alt); }
.vm-tier__flag {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin: 0 0 10px;
  color: var(--vm-ink-soft);
}
.vm-tier--featured .vm-tier__flag { color: var(--vm-on-accent); opacity: 0.85; }
.vm-tier__name {
  font-family: var(--vm-font-display);
  font-size: 22px;
  font-weight: 700;
  margin: 0 0 6px;
}
.vm-tier__blurb { font-size: 15px; color: var(--vm-ink-soft); margin: 0 0 18px; min-height: 3em; }
.vm-tier--featured .vm-tier__blurb { color: var(--vm-on-accent); opacity: 0.9; }
.vm-tier__price {
  font-family: var(--vm-font-display);
  font-size: 40px;
  font-weight: 700;
  line-height: 1;
  margin: 0 0 4px;
  font-variant-numeric: tabular-nums;
}
.vm-tier__price small { font-size: 15px; font-weight: 600; letter-spacing: 0; }
.vm-tier__terms { font-size: 14px; color: var(--vm-ink-soft); margin: 0 0 18px; min-height: 2.6em; }
.vm-tier--featured .vm-tier__terms { color: var(--vm-on-accent); opacity: 0.9; }
.vm-tier__list { list-style: none; margin: 0 0 22px; padding: 0; display: grid; gap: 8px; font-size: 15px; }
.vm-tier__list li { padding-left: 20px; position: relative; }
.vm-tier__list li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.55em;
  width: 8px;
  height: 8px;
  background: var(--vm-accent);
}
.vm-tier--featured .vm-tier__list li::before { background: var(--vm-on-accent); }
.vm-tier__cta { margin-top: auto; }
.vm-tier__cta .vm-btn { width: 100%; }
.vm-tier--featured .vm-btn--primary {
  background: var(--vm-on-accent);
  color: var(--vm-accent);
  border-color: var(--vm-on-accent);
}
.vm-tier--featured .vm-btn--primary:hover {
  background: var(--vm-paper-alt);
  color: var(--vm-accent-deep);
}
.vm-tier--muted .vm-btn--soldout { width: 100%; justify-content: center; }

.vm-toggle {
  display: inline-flex;
  border: 1px solid var(--vm-ink);
  background: var(--vm-paper);
}
.vm-toggle button {
  min-height: 44px;
  padding: 0 20px;
  border: 0;
  background: transparent;
  color: var(--vm-ink);
  font-family: var(--vm-font-text);
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}
.vm-toggle button[aria-pressed="true"] { background: var(--vm-ink); color: var(--vm-paper); }
.vm-toggle button:focus-visible { outline: 3px solid var(--vm-accent); outline-offset: 2px; }

.vm-table-wrap { overflow-x: auto; border: 1px solid var(--vm-rule); background: var(--vm-paper); }
.vm-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 15px;
  font-variant-numeric: tabular-nums;
}
.vm-table th, .vm-table td {
  padding: 14px 16px;
  text-align: left;
  border-bottom: 1px solid var(--vm-rule);
  vertical-align: top;
}
.vm-table thead th {
  background: var(--vm-paper-alt);
  font-family: var(--vm-font-display);
  font-size: 14px;
  letter-spacing: 0.02em;
}
.vm-table tbody th { font-weight: 700; white-space: nowrap; }
.vm-table tr:last-child th, .vm-table tr:last-child td { border-bottom: 0; }
.vm-table__note { font-size: 14px; color: var(--vm-ink-soft); margin: 12px 0 0; }

/* ---------- FAQ ---------- */
.vm-faq { display: grid; gap: 0; border-top: 1px solid var(--vm-rule); max-width: var(--vm-measure); }
.vm-faq details { border-bottom: 1px solid var(--vm-rule); }
.vm-faq summary {
  cursor: pointer;
  list-style: none;
  padding: 18px 36px 18px 0;
  font-weight: 700;
  font-size: 17px;
  position: relative;
  min-height: 44px;
}
.vm-faq summary::-webkit-details-marker { display: none; }
.vm-faq summary::after {
  content: "+";
  position: absolute;
  right: 4px;
  top: 16px;
  font-size: 22px;
  color: var(--vm-accent);
  font-weight: 700;
}
.vm-faq details[open] summary::after { content: "\\2212"; }
.vm-faq summary:hover { color: var(--vm-accent); }
.vm-faq summary:focus-visible { outline: 3px solid var(--vm-accent); outline-offset: 2px; }
.vm-faq p { margin: 0 0 18px; color: var(--vm-ink-soft); max-width: var(--vm-measure); }

/* ---------- legal / document pages ---------- */
.vm-doc { max-width: var(--vm-max); margin: 0 auto; padding: 48px 24px 0; }
.vm-doc__head { max-width: 64ch; margin-bottom: 40px; }
.vm-doc__head h1 { font-size: clamp(32px, 4vw, 44px); margin: 0 0 16px; }
.vm-doc__head p { font-size: 19px; color: var(--vm-ink-soft); margin: 0; }
.vm-doc__updated {
  display: inline-block;
  margin-top: 16px;
  font-size: 15px;
  color: var(--vm-ink-soft);
  background: var(--vm-paper-alt);
  border: 1px solid var(--vm-rule);
  padding: 6px 12px;
}
.vm-doc__body { max-width: var(--vm-measure); }
.vm-doc__body h2 {
  font-size: 24px;
  margin: 44px 0 12px;
}
.vm-doc__body h2:first-child { margin-top: 0; }
.vm-doc__body p, .vm-doc__body li { color: var(--vm-ink); font-size: 17px; }
.vm-doc__body p { margin: 0 0 16px; }
.vm-doc__body ul { margin: 0 0 16px; padding-left: 22px; }
.vm-doc__body li { margin-bottom: 8px; }
.vm-doc__body a { color: var(--vm-accent); text-underline-offset: 3px; }
.vm-doc__body a:hover { color: var(--vm-accent-deep); }

.vm-doc__grid {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 48px;
  align-items: start;
}
.vm-toc {
  position: sticky;
  top: 96px;
  background: var(--vm-paper);
  border: 1px solid var(--vm-rule);
  padding: 18px;
}
.vm-toc h2 {
  font-family: var(--vm-font-text);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--vm-ink-soft);
  margin: 0 0 10px;
}
.vm-toc ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; counter-reset: toc; }
.vm-toc li { counter-increment: toc; }
.vm-toc a {
  display: flex;
  gap: 8px;
  padding: 7px 0;
  color: var(--vm-ink);
  font-size: 15px;
  text-decoration: none;
  min-height: 34px;
  align-items: center;
}
.vm-toc a::before {
  content: counter(toc);
  color: var(--vm-ink-soft);
  font-variant-numeric: tabular-nums;
  font-size: 13px;
}
.vm-toc a:hover { color: var(--vm-accent); }
@media (max-width: 900px) {
  .vm-doc__grid { grid-template-columns: 1fr; gap: 28px; }
  .vm-toc { position: static; }
}

/* ---------- contact ---------- */
.vm-contact {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 48px;
  align-items: start;
}
.vm-facts { display: grid; gap: 20px; }
.vm-fact {
  background: var(--vm-paper);
  border: 1px solid var(--vm-rule);
  padding: 20px 22px;
}
.vm-fact h3 { font-family: var(--vm-font-text); font-size: 14px; letter-spacing: 0.04em; text-transform: uppercase; color: var(--vm-ink-soft); margin: 0 0 8px; }
.vm-fact p { margin: 0; font-size: 17px; }
.vm-fact a { color: var(--vm-accent); font-weight: 600; }
.vm-form {
  background: var(--vm-paper);
  border: 1px solid var(--vm-rule-strong);
  padding: 28px;
  display: grid;
  gap: 18px;
}
.vm-form h2 { font-size: 22px; margin: 0; }
.vm-form__row { display: grid; gap: 8px; }
.vm-form label { font-size: 15px; font-weight: 700; }
.vm-form__status {
  min-height: 24px;
  margin: 0;
  font-size: 15px;
  color: var(--vm-ink-soft);
}
.vm-form__status[data-state="ok"] { color: var(--vm-accent-deep); font-weight: 600; }
.vm-form__status[data-state="error"] { color: #b3261e; font-weight: 600; }
.vm-chips { display: flex; flex-wrap: wrap; gap: 10px; }
.vm-chip {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 18px;
  background: var(--vm-paper);
  border: 1px solid var(--vm-rule-strong);
  color: var(--vm-ink);
  font-family: var(--vm-font-text);
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}
.vm-chip:hover { border-color: var(--vm-ink); background: var(--vm-paper-alt); }
.vm-chip[aria-pressed="true"] {
  background: var(--vm-accent);
  border-color: var(--vm-accent);
  color: var(--vm-on-accent);
}
.vm-chip:focus-visible { outline: 3px solid var(--vm-accent); outline-offset: 2px; }
@media (max-width: 900px) {
  .vm-contact { grid-template-columns: 1fr; gap: 32px; }
  .vm-form { padding: 22px; }
}

/* ---------- steps ---------- */
.vm-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--vm-gap);
  counter-reset: step;
}
.vm-step {
  background: var(--vm-paper);
  border: 1px solid var(--vm-rule);
  padding: 24px;
  counter-increment: step;
}
.vm-step__n {
  font-family: var(--vm-font-display);
  font-size: 34px;
  font-weight: 700;
  color: var(--vm-accent);
  line-height: 1;
  margin: 0 0 12px;
  font-variant-numeric: tabular-nums;
}
.vm-step h3 { font-size: 18px; margin: 0 0 8px; }
.vm-step p { margin: 0; color: var(--vm-ink-soft); font-size: 16px; }

/* ---------- closing band ---------- */
.vm-close {
  background: var(--vm-ink);
  color: var(--vm-paper);
  padding: 72px 0;
  margin-top: var(--vm-section);
}
.vm-close__inner {
  max-width: var(--vm-max);
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
}
.vm-close h2 { font-size: clamp(26px, 3vw, 34px); margin: 0; max-width: 22ch; color: var(--vm-paper); }
.vm-close .vm-btn--primary { background: var(--vm-accent); border-color: var(--vm-accent); }

/* ---------- utilities ---------- */
.vm-sr-only {
  position: absolute;
  width: 1px; height: 1px;
  padding: 0; margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
.vm-stack { display: grid; gap: 18px; }
.vm-center { text-align: center; }
.vm-tabular { font-variant-numeric: tabular-nums; }
`;
