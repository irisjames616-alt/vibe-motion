import type { NativePageProps } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import { LinkBody } from "./LinkBody";

/* The legal document pages — /privacy/, /terms/, /cookies/, /refund/ — each
 * render their own approved copy as a single reading column in the site's
 * chrome, with the section ids the copy names, the opening links, and the FAQ
 * as a definition list when the copy has one. One layout for documents the
 * design drew the same way: a heading, a lede, then headed sections. */

export function LegalPage({ content, config }: NativePageProps) {
  const s = uiStringsFor(config.language || "en");
  const sections = content.sections ?? [];
  const faq = content.faq ?? [];
  const ctas = content.ctas ?? [];

  return (
    <>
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
            <section className="vm-doc-section" aria-label={s.faqTitle}>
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
            </section>
          ) : null}
        </div>
      </main>
    </>
  );
}

export default LegalPage;
