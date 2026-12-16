# Site memory

<!-- site-memory/1 -->

What this site's agents (the engineer, its repairs, the designer and the maker) decided and learned, so a mistake fixed once stays fixed.
Every build, repair and design run reads it first. It is your file: edit, add or delete any line, and add sections of your own.
One line per entry: `- date · what — why: reason (from where)`.
An owner decision that relays your words reads `- date · intent — owner's words: "…" — examples, not rules: … — why: …`: your words kept verbatim, the intent in one sentence, and what you named only as an example.

## Owner decisions
_(none yet)_

## Never do
_(none yet)_

## Product decisions
- 2026-12-09 · Maker chose build: Fix the two Turbopack build errors so `next build` completes with zero errors and the site compiles and deploys: in `components/native/ContactPage.tsx` and `com — why: The build check shows a pure code defect at the build layer, not a plan, copy, or design problem: Turbopack failed with exactly 2 errors — components/native/ContactPage.tsx:6:10 and components/native/PricingPage.tsx:6:10 — both "You're impo (from run_c5a34c8e-3aa)
- 2026-12-08 · The /pricing page's ring-1 keyword is 'ai motion graphics generator pricing': its title, meta description, H1 and heroText carry that phrase (owner growth day 2026-12-08), and lib/site-config.json's /pricing/ route entry — why: Owner asked the existing /pricing page be strengthened for that keyword rather than a duplicate page being built; keeping the route entry and JSON-LD schema in step with the page title/description avoids the meta and structured data disagreeing. (from run_4fde0263-9f9)

## Open issues
_(none yet)_

## Lessons
- 2026-12-15 · Body line height for A1-style reading-rhythm findings is set once via the `--lh-body` token in app/globals.css (:root, 1.5) plus one element rule (p, li, dd, dt, figcaption, blockquote, label, inputs, legend, caption, th — why: QA's re-check (A1) found 8/24 reading blocks at 1.15 line height because body copy only inherited browser/`normal` leading; the fix must live in the type system once, not as page-local overrides (no !important, no duplicated rules). (from run_efb49afc-c03)
- 2026-12-07 · 本运行图片生成与官方媒体目录均为空，asset_plan 三个冻结槽位（guide-hero/vs-hero/about-workflow）全部走 ai-generated-original + 自包含 generated_svg 链，无 sourced 直链可填。 — why: 官方媒体发现无可达来源、image_generation:unavailable，编造 URL 会在物化时被拒；generated_svg 通道经 check_design 验证通过。 (from run_9516bb54-aff-design)
