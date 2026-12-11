import type { NativePageProps } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteFooter, SiteHeader, SkipLink } from "../site/SiteChrome";
import { LinkBody } from "./LinkBody";
import "./pages.css";

/* /vs/ai-video-generator/ — the comparison page in the content-page family
 * (/contact/, /transparent-overlay/): the same hero, document sections and FAQ
 * block. The copy is the approved comparison; every word it carries renders
 * here as written, with its markdown links turned into anchors by LinkBody. */

/** The date a page's copy was last modified, written as a visitor reads it. */
function formatUpdated(value?: string): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en", { year: "numeric", month: "long", day: "numeric" }).format(date);
}

export function VsAiVideoGeneratorPage({ content, config, route }: NativePageProps) {
  const s = uiStringsFor(config.language || "en");
  const sections = content.sections ?? [];
  const faq = content.faq ?? [];
  const ctas = content.ctas ?? [];
  const renderBody = (body: string) => <LinkBody body={body} />;

  return (
    <>
      <SkipLink />
      <SiteHeader config={config} currentPath={route?.path ?? "/vs/ai-video-generator/"} />
      <main id="vm-main" className="vm-main">
        <section className="vm-page-hero">
          <div className="container">
            <h1>{content.h1}</h1>
            <p className="vm-page-lede">{renderBody(content.heroText ?? "")}</p>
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
              {section.body ? <p>{renderBody(section.body)}</p> : null}
              {section.items && section.items.length > 0 ? (
                <ul className="vm-item-list">
                  {section.items.map((item) => (
                    <li key={item.title}>
                      <h3>{item.title}</h3>
                      {item.body ? <p>{renderBody(item.body)}</p> : null}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          {faq.length > 0 ? (
            <section className="vm-doc-section" aria-label={s.faqTitle}>
              <h2>{s.faqTitle}</h2>
              <dl className="vm-faq-list">
                {faq.map((item) => (
                  <div key={item.question} className="vm-faq-item">
                    <dt>{item.question}</dt>
                    <dd>{renderBody(item.answer)}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          <section className="vm-doc-section">
            <h2>{s.backToTool}</h2>
            <div className="row vm-page-ctas">
              <a className="btn btn--secondary" href="/pricing/">
                {content.ctas?.[1]?.label ?? s.backToTool}
              </a>
              <a className="btn btn--secondary" href="/transparent-overlay/">
                {s.backToTool}
              </a>
            </div>
            <p className="vm-close-updated">
              Last updated{" "}
              <time dateTime={route.lastModified ?? content.latestCheckedAt ?? undefined}>
                {formatUpdated(route.lastModified ?? content.latestCheckedAt)}
              </time>
            </p>
          </section>
        </div>
      </main>
      <SiteFooter config={config} />
    </>
  );
}

export default VsAiVideoGeneratorPage;
