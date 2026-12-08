"use client";

import { useState } from "react";
import type { NativePageProps } from "@/lib/content";
import { uiStringsFor } from "@/lib/ui-strings";
import { LinkBody } from "./LinkBody";
import { SiteFooter, SiteHeader, SkipLink } from "../site/SiteChrome";

/* /contact/ — the message form the owner's Studio inbox reads, and the route
 * list for what belongs in each lane. The form posts to the site's own Worker
 * (POST /api/_site/contact) and writes its outcome in the status line. */

type Status = "idle" | "sending" | "sent" | "failed" | "invalid";

export function ContactPage({ content, config }: NativePageProps) {
  const s = uiStringsFor(config.language || "en");
  const sections = content.sections ?? [];
  const ctas = content.ctas ?? [];
  // The site's own domain mailbox (site-config.contactEmail). It is null
  // until the domain is live, so no address is printed before then: the form
  // is the way to reach the owner, and the failure line points back to it.
  const supportEmail = config.contactEmail ?? "";

  const [status, setStatus] = useState<Status>("idle");
  const [statusText, setStatusText] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("invalid");
      setStatusText(s.contactEmailInvalid);
      return;
    }
    if (!message) {
      setStatus("invalid");
      setStatusText(s.contactMessageInvalid);
      return;
    }

    setStatus("sending");
    setStatusText(s.contactSending);

    try {
      const res = await fetch("/api/_site/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          path: "/contact/",
          name: String(data.get("name") ?? "").trim(),
          email,
          subject: String(data.get("subject") ?? "").trim(),
          message,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setStatusText(s.contactSent.replace("{email}", email));
      form.reset();
    } catch {
      setStatus("failed");
      setStatusText(supportEmail ? s.contactFailed.replace("{email}", supportEmail) : s.contactFailedNoEmail);
    }
  }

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
              {supportEmail ? (
                <p className="vm-contact-note">
                  <LinkBody body={s.contactReplyTo.replace("{email}", supportEmail)} />
                </p>
              ) : null}

              <form className="vm-form" data-shipsite-contact onSubmit={onSubmit} noValidate>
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
                <div className="row vm-form-actions">
                  <button
                    type="submit"
                    className="btn btn--primary"
                    aria-busy={status === "sending"}
                    data-shipsite-contact-submit=""
                  >
                    {status === "sending" ? s.contactSending : s.contactSubmit}
                  </button>
                </div>
                <p
                  id="cf-status"
                  className={`vm-form-status${status === "sent" ? " is-ok" : ""}${
                    status === "failed" || status === "invalid" ? " is-err" : ""
                  }`}
                  data-shipsite-status=""
                  role="status"
                  aria-live="polite"
                >
                  {statusText}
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
