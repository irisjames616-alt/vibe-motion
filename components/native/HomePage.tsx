import type { NativePageProps } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteFooter, SiteHeader, SkipLink } from "../site/SiteChrome";
import { LayerDiagram } from "./LayerDiagram";
import { LayerStack } from "./LayerStack";
import { MotionTool } from "./MotionTool";
import "./home.css";

/* The home page's first screen from the design's comp: the lede, the format
 * and aspect chips, the tool on its own ruled sheet, the run row. The rest of
 * the page is the approved copy's sections and FAQ. */

/** The date a page's copy was last modified, written as a visitor reads it. */
function formatUpdated(value?: string): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en", { year: "numeric", month: "long", day: "numeric" }).format(date);
}

function renderBody(body: string): React.ReactNode[] {
  return body.split(/\[([^\]]+)\]\(([^)\s]+)\)/g).map((part, i) => {
    if (i % 3 === 1) {
      const href = body.split(/\[([^\]]+)\]\(([^)\s]+)\)/g)[i + 1];
      return (
        <a key={i} href={href}>
          {part}
        </a>
      );
    }
    if (i % 3 === 0) return <span key={i}>{part}</span>;
    return null;
  });
}

function LinkBody({ body }: { body: string }) {
  const parts = body.split(/(\[[^\]]+\]\([^)\s]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (m) {
          return (
            <a key={i} href={m[2]}>
              {m[1]}
            </a>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

export function HomePage({ route, content, config }: NativePageProps) {
  const s = uiStringsFor(config.language || "en");
  const sections = content.sections ?? [];
  const faq = content.faq ?? [];
  const hero = content.heroText ?? "";
  const ctas = content.ctas ?? [];

  // A short lede for the first screen (the comp's one sentence), then the
  // tool. The hero's full text keeps its place below as the proof lede.

  return (
    <>
      <SkipLink />
      <SiteHeader config={config} currentPath="/" />
      <main id="vm-main" className="vm-main">        <section className="vm-hero" aria-labelledby="vm-h1">
          <div className="container vm-hero-grid">
            <div className="vm-hero-copy">
              <h1 id="vm-h1">{content.h1}</h1>
            </div>

            <div className="vm-hero-tool" id="vm-tool">
              <div className="vm-tool-sheet">
                <ul className="vm-chips-static" aria-label={s.toolFormatLabel}>
                  <li>{s.toolFormatChipWebm}</li>
                  <li>{s.toolFormatChipMp4}</li>
                </ul>
                <ul className="vm-chips-static" aria-label={s.toolAspectLabel}>
                  <li>{s.toolAspectChip16}</li>
                  <li>{s.toolAspectChip9}</li>
                  <li>{s.toolAspectChip1}</li>
                </ul>

                <MotionTool lang={(config.language || "en") as never} />
              </div>
            </div>
          </div>
        </section>

        <section className="vm-proof section--tight" aria-label="What it makes">
          <div className="container">
            <p className="vm-proof-lede">
              <LinkBody body={hero} />
            </p>
            <div className="row vm-proof-ctas">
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

        {sections.map((section) => (
          <section key={section.id} id={section.id} className="section vm-section">
            <div className="container">
              <div className="section-head">
                <h2>{section.title}</h2>
                <div className="section-body">
                  {section.body ? (
                    <p>
                      <LinkBody body={section.body} />
                    </p>
                  ) : null}
                  {section.bodyParts?.map((part) => (
                    <div key={part.heading} className="section-part">
                      {part.heading ? <h3>{part.heading}</h3> : null}
                      <p>
                        <LinkBody body={part.body} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {section.items && section.items.length > 0 ? (
                /* A list of long paragraphs reads as a wall; each item is one line a reader can scan, with
                   the full claim kept as its own sentence inside that line (nothing is dropped). */
                <ul className="vm-item-list vm-item-list--scan">
                  {section.items.map((item) => (
                    <li key={item.title}>
                      <div className="vm-item-lead">
                        <strong>{item.title}</strong>
                        {item.body ? <p><LinkBody body={item.body} /></p> : null}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : null}

              {section.table ? (
                <div className="vm-table-wrap">
                  {section.table.caption ? (
                    <p className="vm-table-caption">{section.table.caption}</p>
                  ) : null}
                  <table className="vm-table">
                    <thead>
                      <tr>
                        {section.table.columns.map((col) => (
                          <th key={col} scope="col">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, ri) => (
                        <tr key={row.recordKey ?? ri}>
                          {row.cells.map((cell, ci) => (
                            <td key={ci} data-label={section.table?.columns[ci]}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {section.table.lastCheckedAt ? (
                    <p className="vm-table-checked">
                      Last checked <time dateTime={section.table.lastCheckedAt}>{section.table.lastCheckedAt}</time>
                    </p>
                  ) : null}
                </div>
              ) : null}

              {/* The stack the copy describes, drawn in code. It sits directly
                  under the prose run that names the layers — the figure beside
                  what it explains, not a figure leaving the next screen
                  empty (A10): the layer table and the FAQ carry on below it. */}
              {/* The stack beside the prose, not under it: the kit's
                  `.ss-body[data-aside]` grid keeps the reading column and the
                  figure on one row, so the screen is never half empty (A3). */}
              {section.diagram ? (
                <div className="vm-figure" data-aside>
                  {section.diagram === "stack" ? (
                    <LayerStack variant="free" />
                  ) : section.diagram === "export" ? (
                    <LayerStack variant="export" />
                  ) : section.diagram === "questions" ? (
                    <LayerStack variant="questions" />
                  ) : (
                    <LayerDiagram />
                  )}
                </div>
              ) : null}
            </div>
          </section>
        ))}

        {faq.length > 0 ? (
          <section className="section vm-faq" aria-labelledby="vm-faq-h">
            <div className="container">
              <div className="section-head">
                <h2 id="vm-faq-h">{s.faqTitle}</h2>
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
        ) : null}

        <section className="section section--tight vm-close" aria-label={s.backToTool}>
          <div className="container">
            <a className="btn btn--secondary" href="#vm-tool">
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

export default HomePage;
