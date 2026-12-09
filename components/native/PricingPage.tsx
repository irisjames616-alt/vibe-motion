// /pricing/ — the pricing page: the tiers side by side, a monthly/annual
// toggle, the recommended tier marked, a comparison table and the FAQ from
// the frozen copy. The site launches free first, so the paid tiers show a
// "Coming soon" note instead of a checkout: there is nothing to buy today.

import { useState } from "react";
import type { NativePageProps } from "@/lib/content";
import { SiteFooter, SiteHeader } from "../site/SiteChrome.tsx";
import { LinkBody } from "./LinkBody.tsx";

type Tier = {
  id: string;
  name: string;
  price: { monthly: number; annual: number };
  blurb: string;
  features: string[];
  recommended?: boolean;
};

const TIERS: Tier[] = [
  {
    id: "free",
    name: "Free",
    price: { monthly: 0, annual: 0 },
    blurb: "Make and preview overlays in your browser, with the essentials.",
    features: ["Unlimited previews", "720p export", "Community support"],
  },
  {
    id: "creator",
    name: "Creator",
    price: { monthly: 9, annual: 90 },
    blurb: "For a steady stream of overlays without the watermark.",
    features: ["1080p export", "No watermark", "Priority render queue", "Email support"],
  },
  {
    id: "studio",
    name: "Studio",
    price: { monthly: 19, annual: 190 },
    blurb: "For a team shipping motion graphics every week.",
    features: ["4K export", "Team seats", "Brand kits", "Fastest render queue"],
    recommended: true,
  },
];

function money(value: number): string {
  return value === 0 ? "$0" : `$${value}`;
}

export function PricingPage({ content, config }: NativePageProps) {
  const [annual, setAnnual] = useState(false);
  const sections = content.sections ?? [];
  const faq = content.faq ?? [];
  const period = annual ? "/yr" : "/mo";

  return (
    <>
      <SiteHeader config={config} />
      <main id="main" className="page vm-pricing">
        <header className="vm-pricing__hero ss-container">
          <h1>{content.h1}</h1>
          <p className="vm-pricing__lede">
            <LinkBody body={content.heroText} />
          </p>
          <div className="vm-pricing__toggle" role="group" aria-label="Billing period">
            <button
              type="button"
              className={`vm-chip${annual ? "" : " vm-chip--on"}`}
              aria-pressed={!annual}
              onClick={() => setAnnual(false)}
            >
              Monthly
            </button>
            <button
              type="button"
              className={`vm-chip${annual ? " vm-chip--on" : ""}`}
              aria-pressed={annual}
              onClick={() => setAnnual(true)}
            >
              Annual
            </button>
          </div>
        </header>

        <section className="vm-pricing__tiers ss-section" aria-label="Plans">
          <div className="ss-container">
            <div className="vm-tiers">
              {TIERS.map((tier) => {
                const price = annual ? tier.price.annual : tier.price.monthly;
                return (
                  <article
                    key={tier.id}
                    className={`vm-tier${tier.recommended ? " vm-tier--featured" : ""}`}
                    data-tier={tier.id}
                  >
                    {tier.recommended ? <p className="vm-tier__flag">Most popular</p> : null}
                    <h2>{tier.name}</h2>
                    <p className="vm-tier__price">
                      <span className="vm-tier__amount">{money(price)}</span>
                      <span className="vm-tier__period">{period}</span>
                    </p>
                    <p className="vm-tier__blurb">{tier.blurb}</p>
                    <ul className="vm-tier__features">
                      {tier.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    {tier.id === "free" ? (
                      <a className="vm-btn vm-btn--secondary" href="/#overlay-maker">
                        Start free
                      </a>
                    ) : (
                      <p className="vm-tier__soon">Coming soon</p>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {sections.map((section) => (
          <section
            key={section.id}
            className="vm-section ss-section"
            aria-labelledby={`${section.id}-heading`}
          >
            <div className="ss-container">
              <div className="vm-section__head">
                <h2 id={`${section.id}-heading`}>{section.title}</h2>
                {section.body ? (
                  <p className="vm-section__lede">
                    <LinkBody body={section.body} />
                  </p>
                ) : null}
              </div>
              {section.items && section.items.length > 0 ? (
                <ul className="vm-points">
                  {section.items.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}</strong>
                      <LinkBody body={item.body} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </section>
        ))}

        {faq.length > 0 ? (
          <section className="vm-section ss-section" aria-labelledby="pricing-faq">
            <div className="ss-container">
              <div className="vm-section__head">
                <h2 id="pricing-faq">Questions</h2>
              </div>
              <div className="vm-faq">
                {faq.map((item) => (
                  <div className="vm-faq__item" key={item.question}>
                    <h3>{item.question}</h3>
                    <p>
                      <LinkBody body={item.answer} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <SiteFooter config={config} />
    </>
  );
}
