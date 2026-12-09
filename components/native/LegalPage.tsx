// The legal documents' shared composition: a hero naming the document, an
// "on this page" index that stays beside the prose on a desktop, and the
// sections of the frozen copy rendered in their array order. Each legal page
// wraps this with its own h1 and lede so the nav label and the heading name
// the same thing.
//
// The prose goes through LinkBody so frozen markdown links become anchors
// (a bare expression here is refused by the copy admission gate).

import type { PageContent, PageSection, SiteConfig } from "@/lib/content";
import { LinkBody } from "./LinkBody.tsx";
import { SiteFooter, SiteHeader } from "../site/SiteChrome.tsx";

function SectionBody({ body }: { body: string }) {
  if (!body) return null;
  return <LinkBody body={body} />;
}

export type LegalPageProps = {
  content: PageContent;
  config: SiteConfig;
  /** The heading this document's nav entry names; the page's h1. */
  heading: string;
  /** One line under the heading: what this document covers. */
  lede: string;
  /** The document's sections in their approved order. */
  sections: PageSection[];
  /** The document's questions and answers, when the copy carries them. */
  faq?: { question: string; answer: string }[];
};

export function LegalPage({ content, config, heading, lede, sections, faq }: LegalPageProps) {
  const bodySections = sections;
  const faqList = faq ?? [];

  return (
    <>
      <SiteHeader config={config} />
      <main id="main" className="page vm-doc">
        <header className="vm-doc__hero ss-container">
          <div className="vm-doc__heroInner">
            <h1>{heading}</h1>
            <p className="vm-doc__lede">{lede}</p>
          </div>
        </header>

        <div className="vm-doc__body ss-container">
          {bodySections.length > 0 ? (
            <nav className="vm-toc" aria-label="On this page">
              <p className="vm-toc__title">On this page</p>
              <ol className="vm-toc__list">
                {bodySections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.title}</a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <div className="vm-doc__prose">
            {bodySections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="vm-doc__section"
                aria-labelledby={`${section.id}-heading`}
              >
                <h2 id={`${section.id}-heading`}>{section.title}</h2>
                <SectionBody body={section.body} />
                {section.items && section.items.length > 0 ? (
                  <ul className="vm-doc__items">
                    {section.items.map((item, index) => (
                      <li key={`${section.id}-item-${index}`}>
                        {item.title ? <strong>{item.title}</strong> : null}
                        {item.title ? " " : null}
                        <SectionBody body={item.body} />
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.table ? (
                  <div className="vm-doc__tableWrap">
                    <table className="vm-table">
                      <caption>{section.table.caption}</caption>
                      <thead>
                        <tr>
                          {section.table.columns.map((column) => (
                            <th key={column} scope="col">
                              {column}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, index) => (
                          <tr key={`${section.id}-row-${index}`}>
                            {row.cells.map((cell, cellIndex) => (
                              <td key={`${section.id}-cell-${cellIndex}`}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {section.table.lastCheckedAt ? (
                      <p className="vm-doc__checked">
                        Checked{" "}
                        <time dateTime={section.table.lastCheckedAt}>{section.table.lastCheckedAt}</time>
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </section>
            ))}

            {faqList.length > 0 ? (
              <section className="vm-doc__section" aria-labelledby="doc-faq-heading">
                <h2 id="doc-faq-heading">Questions</h2>
                <div className="vm-faq">
                  {faqList.map((item) => (
                    <div className="vm-faq__item" key={item.question}>
                      <h3>{item.question}</h3>
                      <SectionBody body={item.answer} />
                    </div>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </div>
      </main>
      <SiteFooter config={config} />
      {/* `content` stays in the props so each wrapper's copy is what renders. */}
      <span hidden data-doc={content.title ?? ""} />
    </>
  );
}
