import type { NativePageProps } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import { LinkBody } from "./LinkBody";
import { SiteFooter, SiteHeader, SkipLink } from "../site/SiteChrome";

/* /contact/ — the message form the owner's Studio inbox reads, and the route
 * list for what belongs in each lane. It is a native POST to the site's own
 * Worker (/api/_site/contact): the browser navigates on submit, the Worker
 * answers with the HTML in contact-form.tsx, so this component is a plain
 * Server Component and carries no client hook of its own. */

export function ContactPage({ content, config }: NativePageProps) {
  const s = uiStringsFor(config.language || "en");
  const sections = content.sections ?? [];
  const ctas = content.ctas ?? [];

  return (
    <>
      <SkipLink />
      <SiteHeader config={config} currentPath="/contact/" />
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

        <section className="section vm-contact" aria-labelledby="vm-contact-form-h">
          <div className="container vm-contact-grid">
            <div className="vm-contact-form-wrap">
              <h2 id="vm-contact-form-h">{s.contactFormTitle}</h2>
              {config.contactEmail ? (
                <p className="vm-contact-note">
                  <LinkBody body={s.contactReplyTo.replace("{email}", config.contactEmail)} />
                </p>
              ) : null}

              {/* Native submit: the Worker answers with contact-form.tsx,
                  which posts back to /api/_site/contact and renders the
                  status line — no client bundle on this page. */}
              <form className="vm-form" data-shipsite-contact method="post" action="/api/_site/contact">
                <div className="field">
                  <label htmlFor="cf-name">{s.contactNameLabel}</label>
                  <input className="input" id="cf-name" name="name" type="text" autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="cf-email">{s.contactEmailLabel}</label>
                  <input
                    className="input"
                    id="cf-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    aria-describedby="cf-status"
                  />
                </div>
                <div className="field">
                  <label htmlFor="cf-subject">{s.contactSubjectLabel}</label>
                  <input className="input" id="cf-subject" name="subject" type="text" />
                </div>
                <div className="field">
                  <label htmlFor="cf-message">{s.contactMessageLabel}</label>
                  <textarea
                    className="textarea"
                    id="cf-message"
                    name="message"
                    required
                    rows={7}
                    aria-describedby="cf-status"
                  />
                </div>
                <input type="hidden" name="path" value="/contact/" />
                <div className="row vm-form-actions">
                  <button type="submit" className="btn btn--primary" data-shipsite-contact-submit="">
                    {s.contactSubmit}
                  </button>
                </div>
                <p id="cf-status" className="vm-form-status" data-shipsite-status="" role="status" aria-live="polite">
                  {" "}
                </p>
              </form>
            </div>

            <aside className="vm-contact-aside" aria-label={s.contactRoutesTitle}>
              <h2>{s.contactRoutesTitle}</h2>
              <ul className="vm-item-list vm-routes">
                {sections
                  .find((x) => x.id === "routes")
                  ?.items?.map((item) => (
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
              {sections.find((x) => x.id === "what-to-send") ? (
                <div className="vm-aside-block">
                  <h2>{sections.find((x) => x.id === "what-to-send")!.title}</h2>
                  <p>
                    <LinkBody body={sections.find((x) => x.id === "what-to-send")!.body ?? ""} />
                  </p>
                </div>
              ) : null}
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter config={config} />
    </>
  );
}

export default ContactPage;
