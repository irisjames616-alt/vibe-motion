// /contact/ — the contact page. A visitor arriving here wants one thing: a
// real way to reach the site. The form posts to the site's own Worker and
// answers in its status line; the details beside it say what to send and
// where a reply goes.

import { useState } from "react";
import type { NativePageProps } from "@/lib/content";
import { SiteFooter, SiteHeader } from "../site/SiteChrome.tsx";
import { LinkBody } from "./LinkBody.tsx";
import { uiStringsFor } from "@/lib/ui-strings";

type SendState = "idle" | "sending" | "stored" | "failed";

export function ContactPage({ content, config, locale = "en" }: NativePageProps) {
  const s = uiStringsFor(locale).contact;
  const [state, setState] = useState<SendState>("idle");
  const [status, setStatus] = useState("");
  const sections = content.sections ?? [];

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setState("sending");
    setStatus("Sending…");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: String(data.get("email") ?? ""),
          message: String(data.get("message") ?? ""),
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setState("stored");
      setStatus("Message stored. We reply to the address you gave.");
      form.reset();
    } catch {
      setState("failed");
      setStatus("We could not store your message. Please try again.");
    }
  }

  return (
    <>
      <SiteHeader config={config} />
      <main id="main" className="page vm-contact">
        <header className="vm-contact__hero ss-container">
          <h1>{content.h1}</h1>
          <p className="vm-contact__lede">
            <LinkBody body={content.heroText} />
          </p>
        </header>

        <section className="vm-contact__body ss-section" aria-labelledby="contact-form-heading">
          <div className="ss-container vm-contact__grid">
            <div className="vm-contact__formWrap">
              <h2 id="contact-form-heading">Send a message</h2>
              <form className="vm-form" data-shipsite-contact onSubmit={onSubmit} noValidate={false}>
                <label className="vm-form__field">
                  <span>Your email</span>
                  <input type="email" name="email" required autoComplete="email" placeholder="you@example.com" />
                </label>
                <label className="vm-form__field">
                  <span>Message</span>
                  <textarea name="message" rows={6} required placeholder="What would you like to tell us?" />
                </label>
                <div className="vm-form__actions">
                  <button
                    type="submit"
                    className="vm-btn vm-btn--primary"
                    aria-busy={state === "sending"}
                    disabled={state === "sending"}
                  >
                    {state === "sending" ? "Sending…" : "Send message"}
                  </button>
                </div>
                <p className="vm-form__status" data-shipsite-status role="status" aria-live="polite">
                  {status}
                </p>
              </form>
            </div>

            <aside className="vm-contact__aside">
              {sections.map((section) => (
                <div className="vm-contact__asideBlock" key={section.id}>
                  <h2>{section.title}</h2>
                  <p>
                    <LinkBody body={section.body} />
                  </p>
                  {section.items && section.items.length > 0 ? (
                    <ul className="vm-points vm-points--single">
                      {section.items.map((item) => (
                        <li key={item.title}>
                          <strong>{item.title}</strong>
                          <LinkBody body={item.body} />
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
