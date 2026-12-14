import type { NativePageProps } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteFooter, SiteHeader, SkipLink } from "../site/SiteChrome";
import { MotionTool } from "./MotionTool";
import { LinkBody } from "./LinkBody";

/* /transparent-overlay/ — the video overlay generator page: a tool variant.
 * The approved copy's sections and FAQ render through the same document
 * layout its sibling content routes use, and the tool itself is mounted on
 * this page (its copy tells the visitor to use "the transparent overlay
 * generator on this page"), so the loop the copy describes runs right here.
 */

/** The date a page's copy was last modified, written as a visitor reads it. */
function formatUpdated(value?: string): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en", { year: "numeric", month: "long", day: "numeric" }).format(date);
}

function renderSections(
  sections: NonNullable<NativePageProps["content"]["sections"]>,
  renderBody: (body: string) => React.ReactNode,
) {
  return sections.map((section) => (
    <section key={section.id} id={section.id} className="vm-doc-section">
      <h2>{section.title}</h2>
      {section.body ? <p>{renderBody(section.body)}</p> : null}
      {section.bodyParts?.map((part, index) => (
        <p key={index}>{renderBody(part.body)}</p>
      ))}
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
  ));
}

export function TransparentOverlayPage({ content, config, route }: NativePageProps) {
  const s = uiStringsFor(config.language || "en");
  const sections = content.sections ?? [];
  const faq = content.faq ?? [];
  const ctas = content.ctas ?? [];
  // The generator section renders once, wrapped around the tool itself.
  const generator = sections.find((section) => section.id === "video-overlay-generator");
  const afterTool = sections.filter((section) => section.id !== "video-overlay-generator");
  const renderBody = (body: string) => <LinkBody body={body} />;

  return (
    <>
      <SkipLink />
      <SiteHeader config={config} currentPath={route?.path ?? "/transparent-overlay/"} />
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
          <section id="video-overlay-generator" className="vm-doc-section">
            <h2>{generator?.title ?? "Video Overlay Generator"}</h2>
            {generator?.body ? <p>{renderBody(generator.body)}</p> : null}
            {generator?.items && generator.items.length > 0 ? (
              <ul className="vm-item-list">
                {generator.items.map((item) => (
                  <li key={item.title}>
                    <h3>{item.title}</h3>
                    {item.body ? <p>{renderBody(item.body)}</p> : null}
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="vm-tool-sheet">
              <ul className="vm-chips-static" aria-label={s.toolFormatLabel}>
                <li>{s.toolFormatChipWebm}</li>
                <li>{s.toolFormatChipMp4}</li>
              </ul>
              <MotionTool lang={(config.language || "en") as never} />
            </div>
          </section>

          {renderSections(afterTool, renderBody)}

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

        <section className="section section--tight vm-close" aria-label={s.backToTool}>
          <div className="container">
            <a className="btn btn--secondary" href="#video-overlay-generator">
              {s.backToTool}
            </a>
            <p className="vm-close-updated">
              Last updated{" "}
              <time dateTime={route.lastModified ?? content.latestCheckedAt ?? undefined}>
                {formatUpdated(route.lastModified ?? content.latestCheckedAt)}
              </time>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter config={config} />
    </>
  );
}
