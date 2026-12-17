import type { NativePageProps } from "@/lib/content";
import { SiteHeader, SkipLink } from "../site/SiteChrome";
import { PageIndex } from "../PageIndex";
import { Section } from "../Layout";
import { LinkBody } from "./LinkBody";
import { VsDiagram } from "./VsDiagram";
import "./pages.css";
import "./VsPage.css";

/* /vs/ai-video-generator/ — the comparison page in the content-page family:
   hero, the copy's own sections as reading blocks, an FAQ block and the
   closing CTA. Everything a section can carry (body, items, table, steps)
   renders, so no section ever shows as an empty heading. */

const FAQ_IDS = new Set(["faq", "common-questions", "billing-questions", "questions"]);
const STEP_IDS = new Set(["how-it-works", "steps"]);
const TABLE_IDS = new Set(["comparison", "plans-and-billing", "plans", "billing", "specifications"]);
const FIGURE_IDS = new Set([
  "what-each-one-outputs",
  "export-and-transparency",
  "files-and-prompts-you-send",
  "what-happens-to-your-renders-and-your-plan",
  "how-a-render-leaves-the-browser",
]);

function isTableLike(row: unknown): row is Record<string, string> {
  return (
    typeof row === "object" &&
    row !== null &&
    !Array.isArray(row) &&
    typeof (row as Record<string, unknown>).label === "string" &&
    typeof (row as Record<string, unknown>).value === "string"
  );
}

function normalizeTable(table: {
  caption?: string;
  columns?: string[];
  rows?: unknown[];
}): { caption?: string; columns?: string[]; rows: string[][] } | null {
  const rows = Array.isArray(table.rows) ? table.rows : [];
  if (rows.length === 0) return null;
  const labelValue = rows.every(isTableLike);
  const cellRows: string[][] = labelValue
    ? rows.map((row) => {
        const r = row as Record<string, string>;
        return [r.label, r.value];
      })
    : rows.map((row) =>
        Array.isArray(row) ? row.map((cell) => String(cell)) : [String(row)],
      );
  const columns =
    table.columns && table.columns.length > 0
      ? table.columns
      : labelValue
        ? ["", ""]
        : Array.from({ length: Math.max(...cellRows.map((r) => r.length)) }, (_, i) =>
            i === 0 ? "" : `Column ${i + 1}`,
          );
  return { caption: table.caption, columns, rows: cellRows };
}

export function VsAiVideoGeneratorPage({ content, config, route }: NativePageProps) {
  const ctas = content.ctas ?? [];
  const sections = content.sections ?? [];
  const diagramStages = content.sections.flatMap((section) => section.diagramStages ?? []);
  const renderBody = (body: string) => <LinkBody body={body} />;
  // The page's own index: the reading sections that follow, so the rail beside
  // the prose lists the headings this page actually has.
  const pageIndexItems = sections
    .filter((section) => section.id && section.title)
    .map((section) => ({ id: section.id!, label: section.title! }));

  return (
    <>
      <SkipLink />
      <SiteHeader config={config} currentPath={route?.path ?? "/vs/ai-video-generator/"} />
      <main id="vm-main" className="vm-main vm-vs-main">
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

        {/* The document body is a reading section: the framework's Section puts an
            80ch measure in the grid's first column with the page's index in the
            width beside it, both aligned to one width and one gap (B1), so no half
            of the screen is left empty. */}
        <Section
          id="page-contents"
          level={3}
          title={content.indexTitle ?? "On this page"}
          lead={content.indexLead}
        >
          <div className="ss-body" data-reading>
            <p>{content.indexLead}</p>
          </div>
          <PageIndex indexedPage={INDEXED_PAGE} />
        </Section>
          {sections.map((section) => {
            const isTable =
              (section.id && TABLE_IDS.has(section.id)) || Boolean(section.table);
            const isFaq =
              (section.id && FAQ_IDS.has(section.id)) ||
              (!isTable && Boolean(section.items));
            const isStep =
              (section.id && STEP_IDS.has(section.id)) ||
              (!isTable && Boolean(section.steps));
            const normalizedTable = section.table ? normalizeTable(section.table) : null;
            const isFigure =
              (section.id && FIGURE_IDS.has(section.id)) ||
              (diagramStages.length > 0 && section.id === "what-each-one-outputs");

            /* "What each one outputs": the editor-track figure sits beside the prose it
               explains (a diagram drawn from the approved copy, not an image), so a
               scanner landing mid-section has the thing the text describes. */
            const bodyBlock = (
              <>
                {section.body ? <p>{renderBody(section.body)}</p> : null}
                {section.bodyParts && section.bodyParts.length > 0 ? (
                  <div className="vm-section-parts">
                    {section.bodyParts.map((part) => (
                      <div key={part.heading ?? part.body} className="vm-section-part">
                        {part.heading ? <h3>{part.heading}</h3> : null}
                        <p>{renderBody(part.body)}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
                {section.items && section.items.length > 0 && !isFaq ? (
                  <ul className="vm-item-list vm-item-list--scan">
                    {section.items.map((item) => (
                      <li key={item.title} className="vm-item">
                        <span className="vm-item-lead">
                          <strong>{item.title}</strong>
                          {item.body}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </>
            );

            return (
              <Section key={section.id} id={section.id} title={section.title}>
                {isFigure && diagramStages.length > 0 ? (
                  <div className="vm-vs-split">
                    <div>{bodyBlock}</div>
                    <VsDiagram stages={diagramStages} />
                  </div>
                ) : (
                  bodyBlock
                )}
                {section.image ? (
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={section.image.src} alt={section.image.alt} />
                    {section.image.caption ? (
                      <figcaption>{section.image.caption}</figcaption>
                    ) : null}
                  </figure>
                ) : null}
                {section.video ? (
                  <video controls preload="metadata" src={section.video.src} title={section.video.title} />
                ) : null}
                {normalizedTable ? (
                  <div className="vm-table-wrap">
                    <table className="vm-table">
                      {normalizedTable.caption ? (
                        <caption>{normalizedTable.caption}</caption>
                      ) : null}
                      <thead>
                        <tr>
                          {normalizedTable?.columns?.map((column) => (
                            <th key={column || "head"} scope="col">
                              {column}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {normalizedTable.rows.map((row) => (
                          <tr key={row.join("|")}>
                            {row.map((cell, index) =>
                              index === 0 ? (
                                <th key={`${cell}-${index}`} scope="row">
                                  {cell}
                                </th>
                              ) : (
                                <td key={`${cell}-${index}`}>{cell}</td>
                              ),
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
                {section.steps && section.steps.length > 0 ? (
                  <ol className="vm-steps">
                    {section.steps.map((step) => (
                      <li key={step.title}>
                        <h3>{step.title}</h3>
                        <p>{renderBody(step.body)}</p>
                      </li>
                    ))}
                  </ol>
                ) : null}
                {isFaq && section.items && section.items.length > 0 ? (
                  <div className="vm-faq vm-faq--two">
                    {section.items.map((item) => (
                      <div key={item.title} className="vm-faq-item">
                        <h3>{item.title}</h3>
                        <p>{renderBody(item.body)}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
                {!isTable && section.table ? null : null}
              </Section>
            );
          })}
        </Section>

        {content.cta ? (
          <section className="vm-cta">
            <div className="container">
              <h2>{content.cta.title}</h2>
              <p className="vm-cta-line">{content.cta.line}</p>
              <div className="row">
                {content.cta.primary ? (
                  <a
                    className={content.cta.primary.primary ? "btn btn--primary" : "btn btn--secondary"}
                    href={content.cta.primary.href}
                  >
                    {content.cta.primary.label}
                  </a>
                ) : null}
                {content.cta.secondary ? (
                  <a className="btn btn--secondary" href={content.cta.secondary.href}>
                    {content.cta.secondary.label}
                  </a>
                ) : null}
              </div>
            </div>
          </section>
        ) : null}
      </main>
    </>
  );
}

export default VsAiVideoGeneratorPage;
