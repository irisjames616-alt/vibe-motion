import type { NativePageProps } from "@/lib/content";
import Link from "next/link";
import { LinkBody } from "./LinkBody";
import { SiteFooter, SiteHeader, SkipLink } from "../site/SiteChrome";
import { OverlayMaker } from "./OverlayMaker";

export function TransparentOverlayPage({ content, config, route }: NativePageProps) {
  const currentPath = route?.path ?? "/transparent-overlay/";
  const ctas = content.ctas ?? [];
  const sections = content.sections ?? [];
  const faq = content.faq ?? [];

  return (
    <>
      <SkipLink />
      <SiteHeader config={config} currentPath={currentPath} />
      <main id="vm-main" className="vm-main">
        <section className="hero" aria-label={content.title || content.h1}>
          <div className="container">
            <h1>{content.h1}</h1>
            <p className="vm-page-lede">
              <LinkBody body={content.heroText || ""} />
            </p>
            {ctas.length > 0 ? (
              <div className="row vm-page-ctas">
                {ctas.map((cta, index) => (
                  <Link
                    key={`${cta.label}-${index}`}
                    href={cta.href}
                    className={(cta.primary ?? index === 0) ? "btn btn--primary" : "btn btn--secondary"}
                  >
                    {cta.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        <section
          className="section vm-overlay-tool"
          aria-labelledby="vm-overlay-tool-heading"
          data-tool="overlay-maker"
        >
          <div className="container">
            <h2 id="vm-overlay-tool-heading">Make your overlay</h2>
            <OverlayMaker />
          </div>
        </section>

        <div className="container vm-doc">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="vm-doc-section">
              <h2>{section.title}</h2>
              {section.body ? (
                <p>
                  <LinkBody body={section.body} />
                </p>
              ) : null}
              {section.items && section.items.length > 0 ? (
                <ul className="vm-item-list">
                  {section.items.map((item) => (
                    <li key={item.title}>
                      <h3>{item.title}</h3>
                      {item.body ? (
                        <p>
                          <LinkBody body={item.body} />
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          {faq.length > 0 ? (
            <section className="vm-doc-section" aria-label="Questions">
              <dl className="vm-faq-list">
                {faq.map((item) => (
                  <div key={item.question} className="vm-faq-item">
                    <dt>
                      <h3>{item.question}</h3>
                    </dt>
                    <dd>
                      <LinkBody body={item.answer} />
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          <section className="vm-doc-section" aria-label="Related pages">
            <h2>Related pages</h2>
            <ul className="vm-item-list">
              <li>
                <h3>Refund policy</h3>
                <p>
                  A failed cloud render is refunded in full and refunds are answered within 10 business days — read the{" "}
                  <Link href="/refund/">refund policy</Link>.
                </p>
              </li>
            </ul>
          </section>
        </div>
      </main>
      <SiteFooter config={config} />
    </>
  );
}
