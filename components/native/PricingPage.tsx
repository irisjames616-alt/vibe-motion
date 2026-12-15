"use client";

import type { NativePageProps } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import { Faq, Section } from "@/components/Layout";
import { LinkBody } from "./LinkBody";
import { SiteFooter, SiteHeader, SkipLink } from "../site/SiteChrome";

/* /pricing/ — a conventional, scannable pricing page in the ink-stage system:
 * hero, the four plans as cards, the two comparison tables from the approved
 * copy, then the billing FAQ. */

const PLANS = [
  {
    id: "plan-free",
    name: "Free",
    recommended: false,
    price: "$0",
    period: "",
    blurb: "Renders on your own device with no sign-up and no count.",
    features: [
      "No sign-up",
      "No daily or monthly limit on device renders",
      "Transparent WebM and SVG",
      "No cloud render",
    ],
    cta: null as null | { label: string; href: string },
  },
  {
    id: "tier-starter-pack",
    name: "Starter Pack",
    recommended: false,
    price: "$7.99",
    period: "once",
    blurb: "20 cloud renders that never expire.",
    features: ["20 cloud renders once", "Never expires", "No account needed for the pack"],
    cta: { label: "Get the Starter Pack", href: "/pricing/#plans" },
  },
  {
    id: "tier-creator",
    name: "Creator",
    price: "$9",
    period: "a month",
    recommended: true,
    blurb: "30 cloud renders a month for people shipping clips every week.",
    features: ["30 cloud renders a month", "Yearly billing $90 a year", "Sign-in when you buy"],
    cta: { label: "Choose Creator", href: "/pricing/#plans" },
  },
  {
    id: "tier-studio",
    name: "Studio",
    recommended: false,
    price: "$19",
    period: "a month",
    blurb: "60 cloud renders a month for teams and heavy weeks.",
    features: ["60 cloud renders a month", "Yearly billing $190 a year", "Sign-in when you buy"],
    cta: { label: "Choose Studio", href: "/pricing/#plans" },
  },
] as const;

export function PricingPage({ content, config }: NativePageProps) {
  const s = uiStringsFor(config.language || "en");
  const sections = content.sections ?? [];
  const faq = content.faq ?? [];
  const ctas = content.ctas ?? [];

  return (
    <>
      <SkipLink />
      <SiteHeader config={config} currentPath="/pricing/" />
      <main id="vm-main" className="vm-main">
        <section className="vm-page-hero">
          <div className="container">
            {/* The kit's `ss-body` aside keeps the right half of the first screen from standing empty:
                the lede keeps its reading measure on the left, the plan's own actions and the free-path
                notice fill the width beside it (post-launch: 607px of the hero was blank on the right). */}
            <div className="ss-body" data-aside="">
              <div>
                <h1>{content.h1}</h1>
                <p className="vm-page-lede">
                  <LinkBody body={content.heroText ?? ""} />
                </p>
              </div>
              <aside className="vm-hero-aside">
                <div className="row vm-page-ctas">
                  {ctas.map((cta) => (
                    <a
                      key={cta.label}
                      className={cta.primary ? "btn btn--primary" : "btn btn--secondary"}
                      href={cta.href}
                    >
                      {cta.label}
                    </a>
                  ))}
                </div>
                <p className="vm-notice" role="status">
                  {s.pricingNotice}
                </p>
              </aside>
            </div>
          </div>
        </section>

        {/* The approved "opening" section ("Which plan is for you") renders once, as the hero's lede,
            so the frozen #opening anchor exists on the page; the tables carry the facts that follow.
            It is a reading section (aria-labelledby + data-reading) inside the hero's container, so the
            page carries three of them and the "On this page" index holds the prose to the left. */}
        <Section id="opening" title={sections.find((x) => x.id === "opening")?.title ?? ""} className="vm-opening">
          <p><LinkBody body={sections.find((x) => x.id === "opening")?.body ?? ""} /></p>
        </Section>

      <section className="section vm-plans" aria-labelledby="vm-plans-h">
          <div className="container">
            <div className="section-head">
              <h2 id="vm-plans-h">{sections.find((x) => x.id === "plans")?.title ?? "Plans"}</h2>
              <p>
                <LinkBody body={sections.find((x) => x.id === "plans")?.body ?? ""} />
              </p>
            </div>

            {/* The plan map: a diagram drawn in code, so the run of text under "Plans and billing"
                opens on a picture of what the visitor is deciding between (post-launch). */}
            <ul className="vm-plan-map">
              {PLANS.map((plan) => {
                const map = sections.find((x) => x.id === "plans")?.planMap;
                return (
                  <li key={plan.id} className={plan.recommended ? "is-recommended" : ""}>
                    <span className="vm-plan-map-name">
                      {plan.recommended && s.pricingRecommended ? (
                        <span className="vm-plan-map-badge">{s.pricingRecommended}</span>
                      ) : null}
                      {plan.name}
                    </span>
                    <span className="vm-plan-map-price">
                      <strong className="tabular">{plan.price}</strong>
                      {plan.period ? <span>{plan.period}</span> : null}
                    </span>
                    <span className="vm-plan-map-renders">{map?.[plan.id as keyof typeof map]}</span>
                  </li>
                );
              })}
            </ul>

            <ul className="vm-plan-grid">
              {PLANS.map((plan) => (
                <li
                  key={plan.id}
                  className={`vm-plan${plan.recommended ? " is-recommended" : ""}`}
                  data-product={plan.id}
                >
                  {plan.recommended ? (
                    <p className="vm-plan-badge">{s.pricingRecommended}</p>
                  ) : null}
                  <h3 className="vm-plan-name">{plan.name}</h3>
                  <p className="vm-plan-price tabular">
                    <span className="vm-plan-amount">{plan.price}</span>
                    {plan.period ? <span className="vm-plan-period">{plan.period}</span> : null}
                  </p>
                  <p className="vm-plan-blurb">{plan.blurb}</p>
                  <ul className="vm-plan-features">
                    {plan.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  {plan.cta ? (
                    <a
                      className={`btn ${plan.recommended ? "btn--primary" : "btn--secondary"} vm-plan-cta`}
                      href={plan.cta.href}
                      data-shipsite-plan-cta={plan.id}
                    >
                      {plan.cta.label}
                    </a>
                  ) : (
                    <p className="vm-plan-free-note">{s.pricingTierFree}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {sections
          .filter((section) => section.table)
          .map((section) => (
            <section key={section.id} id={section.id} className="section vm-section">
              <div className="container">
                <div className="section-body">
                  {section.body && section.id !== "plans" ? (
                    <p>
                      <LinkBody body={section.body} />
                    </p>
                  ) : null}
                  {/* The long approved paragraph set as headed blocks so a reader can scan
                      it; the heading is the copy's own phrase, the words the copy's own. */}
                  {section.bodyParts?.map((part) => (
                    <div key={part.heading} className="section-part">
                      {part.heading ? <h3>{part.heading}</h3> : null}
                      <p>
                        <LinkBody body={part.body} />
                      </p>
                    </div>
                  ))}
                </div>
                <div className="vm-table-wrap">
                  {section.table!.caption ? (
                    <p className="vm-table-caption">{section.table!.caption}</p>
                  ) : null}
                  <table className="vm-table">
                    <thead>
                      <tr>
                        {section.table!.columns.map((col) => (
                          <th key={col} scope="col">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table!.rows.map((row, ri) => (
                        <tr key={row.recordKey ?? ri}>
                          {row.cells.map((cell, ci) => (
                            <td key={ci} data-label={section.table!.columns[ci]}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {section.table!.lastCheckedAt ? (
                    <p className="vm-table-checked">
                      Last checked{" "}
                      <time dateTime={section.table!.lastCheckedAt}>
                        {section.table!.lastCheckedAt}
                      </time>
                    </p>
                  ) : null}
                </div>
              </div>
            </section>
          ))}

        {/* A reading section: the framework's Section sets the prose and the questions in an 80ch column with the
            page's own index in the width beside it, so the right of the screen is never left empty. */}
        <Section
          id="faq"
          title={sections.find((x) => x.id === "faq")?.title ?? "Billing questions"}
          lead={sections.find((x) => x.id === "faq")?.body ?? ""}
          /* The billing answers read beside the figures they answer for, so the section never
             leaves the half of the screen to its right empty (post-launch: 607px stood blank). */
          aside={
            <div className="vm-at-a-glance">
              <h3>At a glance</h3>
              <ul className="vm-aside-list">
                <li><p><strong>Free</strong> — $0 on your own device, no sign-up, no cap.</p></li>
                <li><p><strong>Starter Pack</strong> — $7.99 once for 20 cloud renders that never expire.</p></li>
                <li><p><strong>Creator</strong> — 30 cloud renders a month, cancel any time.</p></li>
                <li><p><strong>Studio</strong> — $19 a month for 60 cloud renders.</p></li>
              </ul>
            </div>
          }
        >
          <Faq
            items={faq.map((item) => ({
              question: item.question,
              answer: <LinkBody body={item.answer} />,
              key: item.question,
            }))}
          />
        </Section>
      </main>
      <SiteFooter config={config} />
    </>
  );
}

export default PricingPage;