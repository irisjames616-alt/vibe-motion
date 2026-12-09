// / — Vibe Motion's home page: the overlay maker on the first screen,
// then the sections that answer the questions a visitor asks about it.

import type { NativePageProps } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteFooter, SiteHeader } from "../site/SiteChrome.tsx";
import { LinkBody } from "./LinkBody.tsx";
import { OverlayMaker } from "./OverlayMaker.tsx";

type Props = NativePageProps;

export function Home({ content, config, locale = "en" }: Props) {
  const strings = uiStringsFor(locale);
  const sections = content.sections ?? [];

  return (
    <>
      <SiteHeader config={config} language={locale} />
      <main id="main" className="vm-main">
        <section className="vm-hero" aria-labelledby="vm-hero-title">
          <div className="vm-hero__text">
            <h1 id="vm-hero-title" className="vm-h1">
              {content.h1}
            </h1>
            <p className="vm-lede">{renderCopy(content.heroText)}</p>
          </div>
          <OverlayMaker strings={strings} />
        </section>

        {sections.map((section) => (
          <section key={section.id} className="vm-section" id={section.id} aria-labelledby={`${section.id}-title`}>
            <div className="vm-section__head">
              <h2 id={`${section.id}-title`} className="vm-h2">
                {section.title}
              </h2>
              {section.body ? <p className="vm-lede">{renderCopy(section.body)}</p> : null}
            </div>
            {section.items && section.items.length > 0 ? (
              <ul className="vm-points">
                {section.items.map((item) => (
                  <li key={item.title} className="vm-point">
                    <strong className="vm-point__title">{item.title}</strong>
                    <LinkBody body={item.body} />
                  </li>
                ))}
              </ul>
            ) : null}
            {section.steps && section.steps.length > 0 ? (
              <ol className="vm-cards">
                {section.steps.map((step) => (
                  <li key={step.title} className="vm-card">
                    <h3 className="vm-h3">{step.title}</h3>
                    <p className="vm-body">{renderCopy(step.body)}</p>
                  </li>
                ))}
              </ol>
            ) : null}
          </section>
        ))}

        <section className="vm-section vm-section--closing">
            {content.ctas && content.ctas.length > 0 ? (
              <div className="vm-ctas">
                {content.ctas.map((cta) => (
                  <a
                    key={cta.href}
                    className={cta.primary ? "vm-btn vm-btn--primary" : "vm-btn vm-btn--secondary"}
                    href={cta.href}
                    data-shipsite-cta={cta.primary ? "primary" : "secondary"}
                  >
                    {cta.label}
                  </a>
                ))}
              </div>
            ) : null}
          </section>

        <nav className="vm-inline-links" aria-label="More from Vibe Motion">
          <a className="vm-inline-links__link" href="/pricing/">See the plans</a>
          <a className="vm-inline-links__link" href="/contact/">Contact Vibe Motion</a>
        </nav>
      </main>
      <SiteFooter config={config} language={locale} />
    </>
  );
}

export { Home as HomePage };
export default Home;


function renderCopy(value: string) {
  const text = String(value ?? "");
  const chunks = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g);
  return chunks.map((chunk, index) => {
    const bold = /^\*\*([^*]+)\*\*$/.exec(chunk);
    if (bold) return <strong key={index}>{bold[1]}</strong>;
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(chunk);
    if (!link) return chunk;
    const label = link[1];
    const href = link[2];
    if (href.startsWith("https://")) {
      return <a key={index} href={href} data-prose-link="" rel="nofollow noopener" target="_blank">{label}</a>;
    }
    return <a key={index} href={href} data-prose-link="">{label}</a>;
  });
}
