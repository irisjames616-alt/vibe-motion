"use client";

import type { NativePageProps } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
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
            <h1>{content.h1}</h1>
            <p className="vm-page-lede">
              <LinkBody body={content.heroText ?? ""} />
            </p>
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
          </div>
        </section>

      {/* The approved "opening" section ("Which plan is for you") renders once, as the hero's lede,
          so the frozen #opening anchor exists on the page; the tables carry the facts that follow. */}
      <section id="opening" className="section vm-section" aria-labelledby="vm-opening-h">
        <div className="container">
          <div className="section-head">
            <h2 id="vm-opening-h">{sections.find((x) => x.id === "opening")?.title ?? ""}</h2>
            <p>
              <LinkBody body={sections.find((x) => x.id === "opening")?.body ?? ""} />
            </p>
          </div>
        </div>
      </section>

      <section id="plans" className="section vm-plans" aria-labelledby="vm-plans-h">
          <div className="container">
            <div className="section-head">
              <h2 id="vm-plans-h">{sections.find((x) => x.id === "plans")?.title ?? "Plans"}</h2>
              <p>
                <LinkBody body={sections.find((x) => x.id === "plans")?.body ?? ""} />
              </p>
            </div>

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
                <div className="section-head">
                  <h2>{section.title}</h2>
                  {section.body ? (
                    <p>
                      <LinkBody body={section.body} />
                    </p>
                  ) : null}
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

        <section id="faq" className="section vm-faq" aria-labelledby="vm-pricing-faq-h">
          <div className="container">
            <div className="section-head">
              <h2 id="vm-pricing-faq-h">
                {sections.find((x) => x.id === "faq")?.title ?? "Billing questions"}
              </h2>
              <p>
                <LinkBody body={sections.find((x) => x.id === "faq")?.body ?? ""} />
              </p>
            </div>
            <dl className="vm-faq-list">
              {faq.map((item) => (
                <div key={item.question} className="vm-faq-item">
                  <dt>{item.question}</dt>
                  <dd>
                    <LinkBody body={item.answer} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <SiteFooter config={config} />
    </>
  );
}

export default PricingPage;