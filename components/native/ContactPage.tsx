"use client";

import { useState } from "react";
import type { NativePageProps } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import { LinkBody } from "./LinkBody";
import { SiteFooter, SiteHeader, SkipLink } from "../site/SiteChrome";
import "./pages.css";

/* The message form posts as JSON to the site's own Worker, which stores the
 * row and answers { ok, id }; the status line below reports the outcome. */

/* /contact/ — the message form the owner's Studio inbox reads, and the route
 * list for what belongs in each lane. It is a native POST to the site's own
 * Worker (/api/_site/contact): the browser navigates on submit, the Worker
 * answers with the HTML in contact-form.tsx, so this component is a plain
 * Server Component and carries no client hook of its own. */

export function ContactPage({ content, config }: NativePageProps) {
  "use client";
  const s = uiStringsFor(config.language || "en");
  const ctas = content.ctas ?? [];
  const sections = content.sections ?? [];
  const [status, setStatus] = useState<
    "" | "sending" | "sent" | "error" | "rate_limited" | "missing_fields" | "too_long" | "unavailable"
  >("");
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) {
      setStatus("missing_fields");
      return;
    }
    setStatus("sending");
    fetch("/api/_site/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, subject, message, path: String(data.get("path") ?? "/contact/") }),
    })
      .then(async (res) => {
        const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
        if (body.ok) {
          setStatus("sent");
          setSent(true);
          form.reset();
        } else {
          setStatus((body.error as typeof status) || "error");
        }
      })
      .catch(() => setStatus("error"));
  }

  const statusText =
    status === "sending"
      ? s.contactSending
      : status === "sent"
        ? s.contactSent
        : status === "rate_limited"
          ? s.contactRateLimited
          : status === "missing_fields"
            ? s.contactMissingFields
            : status === "too_long"
              ? s.contactTooLong
              : status === "unavailable"
                ? s.contactUnavailable
                : status === "error"
                  ? s.contactFailed
                  : "";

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

              {sent ? (
                <p className="vm-form-status" data-shipsite-status="" data-state="sent" role="status">
                  {s.contactSent}
                </p>
              ) : (
              <form className="vm-form" data-shipsite-contact method="post" action="/api/_site/contact" onSubmit={handleSubmit}>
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
                <p
                  id="cf-status"
                  className="vm-form-status"
                  data-shipsite-status=""
                  data-state={status}
                  role="status"
                  aria-live="polite"
                >
                  {statusText ? ` ${statusText} ` : " "}
                </p>
              </form>
              )}
            </div>

            <aside className="vm-contact-aside" aria-label={s.contactRoutesTitle}>
              <h2>{s.contactRoutesTitle}</h2>
              {/* The only place the owner reads messages is said, beside the
                  form the visitor writes it in. */}
              <p className="vm-aside-claim">Messages are read by the site owner, who runs Vibe Motion alone.</p>
              {sections.map((section) => (
                <div
                  key={section.id}
                  id={section.id}
                  className="vm-aside-block"
                  role="region"
                  aria-label={section.title || section.id}
                >
                  {section.title ? <h3>{section.title}</h3> : null}
                  {section.body ? (
                    <p>
                      <LinkBody body={section.body} />
                    </p>
                  ) : null}
                  {section.items && section.items.length > 0 ? (
                    <ul className="vm-item-list">
                      {section.items.map((item) => (
                        <li key={item.title}>
                          <h4>{item.title}</h4>
                          {item.body ? (
                            <p>
                              <LinkBody body={item.body} />
                            </p>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter config={config} />
    </>
  );
}

export default ContactPage;
