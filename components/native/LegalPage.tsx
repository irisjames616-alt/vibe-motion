import type { NativePageProps } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteFooter, SiteHeader, SkipLink } from "../site/SiteChrome";
import { LinkBody } from "./LinkBody";

/* The legal document pages — /privacy/, /terms/, /cookies/, /refund/ — each
 * render their own approved copy as a single reading column in the site's
 * chrome, with the section ids the copy names, the opening links, and the FAQ
 * as a definition list when the copy has one. One layout for documents the
 * design drew the same way: a heading, a lede, then headed sections. */

type LegalPageProps = NativePageProps & {
  heading?: string;
  lede?: string;
  sections?: NativePageProps["content"]["sections"];
  faq?: NonNullable<NativePageProps["content"]["faq"]>;
};

export function LegalPage({ content, config, route }: LegalPageProps) {
  const s = uiStringsFor(config.language || "en");
  const sections = content.sections ?? [];
  const faq = content.faq ?? [];
  const ctas = content.ctas ?? [];
  /* The legal pages all render through this one component, so the current
   * path has to come from the route registry, which already names this
   * document ("/privacy/", …) — that is what the header marks aria-current
   * on. When a page renders this layout directly (no route passed), the
   * canonical path in the config is the same document, so the header still
   * marks the right item. */
  const currentPath: string = route?.path
    ?? config.routes.find((candidate) => candidate.routeArchetype === "legal")?.path
    ?? "";

  return (
    <>
      <SkipLink />
      <SiteHeader config={config} currentPath={currentPath} />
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
              {/* A long approved paragraph set as headed blocks so a reader can scan it;
                  the heading is the copy's own phrase, the words are the copy's own. */}
              {section.bodyParts?.map((part) => (
                <div key={part.heading} className="section-part">
                  {part.heading ? <h3>{part.heading}</h3> : null}
                  <p>
                    <LinkBody body={part.body} />
                  </p>
                </div>
              ))}
              {section.items && section.items.length > 0 ? (
                /* Each item keeps its bold lead as its own heading above a short body, so a stack of
                   long items stays scannable instead of reading as a wall of paragraphs. */
                <ul className="vm-item-list vm-item-list--scan">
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

          {/* The page's own index sits in the width beside the prose, so a
              reading section never leaves the half of the screen to its right
              empty (post-launch: the copy column ran alone at 594px). */}
          <nav className="vm-doc-index" aria-label="On this page">
            <h2>On this page</h2>
            <ol>
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.title}</a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        {route?.lastModified ? (
          <p className="vm-close-updated">
            Last updated{" "}
            <time dateTime={route.lastModified}>
              {new Intl.DateTimeFormat("en", {
                year: "numeric",
                month: "long",
                day: "numeric",
              }).format(new Date(route.lastModified))}
            </time>
          </p>
        ) : null}
      </main>
      <SiteFooter config={config} />
    </>
  );
}

export default LegalPage;
