"use client";

// The site's chrome: one header row on a desktop, one drawer on a phone, and
// a footer of the site's own link groups. Every top-level page is reachable
// from here. The look is the design's — brand colour carries the header bar,
// links are grouped rather than spread, and the drawer is the only floating
// surface.

import { useEffect, useId, useState } from "react";
import { usePathname } from "next/navigation";

import type { SiteConfig, SiteLocale } from "@/lib/site-config";
import { uiStringsFor } from "@/lib/ui-strings";

export type SiteChromeProps = {
  config: SiteConfig;
  /** Optional override for the active nav item; absent, the header reads
   *  the current path from the router itself. */
  currentPath?: string;
  /** Page language code; the primary language when absent. */
  language?: string;
  /** The page's locale, so the header can link its alternate. */
  locale?: SiteLocale;
};

function isCurrent(item: { label: string; href: string }, route: string): boolean {
  const a = item.href.replace(/\/+$/, "") || "/";
  const b = route.replace(/\/+$/, "") || "/";
  return a === b;
}

function Brand({ config }: { config: SiteConfig }) {
  const logo = typeof config.brandLogo === "string" ? config.brandLogo : null;
  return (
    <a className="vm-brand" href="/" aria-label={`${config.brandName} home`}>
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="vm-brand__mark" src={logo} alt="" width={28} height={28} />
      ) : (
        <span className="vm-brand__mark vm-brand__mark--text" aria-hidden="true">
          {config.brandName.slice(0, 1)}
        </span>
      )}
      <span className="vm-brand__name">{config.brandName}</span>
    </a>
  );
}

function NavLinks({
  items,
  route,
  className,
}: {
  items: { label: string; href: string }[];
  route: string;
  className?: string;
}) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.href}>
          <a
            className="vm-nav__link"
            href={item.href}
            aria-current={isCurrent(item, route) ? "page" : undefined}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** The header: brand, one row of links, the main action at the right,
 * and one drawer on a phone. */
export function SiteHeader({ config, currentPath, language = "en" }: SiteChromeProps) {
  const strings = uiStringsFor(language);
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const pathname = usePathname();
  const route = currentPath ?? pathname ?? "/";

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const nav: { label: string; href: string }[] = (config.nav ?? []).map((item) => ({
    label: item.label,
    href: item.href,
  }));

  return (
    <header className="vm-header">
      <div className="vm-header__inner">
        <Brand config={config} />

        <nav className="vm-header__nav" aria-label={strings.menuLabel}>
          <NavLinks items={nav} route={route} className="vm-nav" />
        </nav>

        <div className="vm-header__end">
          <a className="vm-btn vm-btn--primary vm-btn--small" href="/#overlay-maker">
            Make an overlay
          </a>
          <button
            type="button"
            className="vm-burger"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? strings.menuClose : strings.menuOpen}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="vm-burger__bars" aria-hidden="true" />
            <span className="vm-burger__text">{open ? strings.menuClose : strings.menuOpen}</span>
          </button>
        </div>
      </div>

      <div id={panelId} className={`vm-drawer${open ? " is-open" : ""}`} hidden={!open}>
        <nav aria-label={strings.menuLabel}>
          <NavLinks items={nav} route={route} className="vm-drawer__list" />
        </nav>
        <a className="vm-btn vm-btn--primary" href="/#overlay-maker" onClick={() => setOpen(false)}>
          Make an overlay
        </a>
      </div>
    </header>
  );
}

/** The footer: the site's groups of links, the note, and the small print. */
export function SiteFooter({ config, language = "en" }: SiteChromeProps) {
  const strings = uiStringsFor(language);
  const groups = config.footerGroups ?? [];

  return (
    <footer className="vm-footer">
      <div className="vm-footer__inner">
        <div className="vm-footer__brand">
          <p className="vm-footer__name">{config.brandName}</p>
          <p className="vm-footer__tagline">{strings.footerTagline}</p>
        </div>

        {groups.length ? (
          <div className="vm-footer__groups">
            {groups.map((group) => (
              <nav key={group.title} className="vm-footer__group" aria-label={group.title}>
                <p className="vm-footer__group-title">{group.title}</p>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <a className="vm-footer__link" href={link.href}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        ) : null}
      </div>

      <div className="vm-footer__smallprint">
        {config.footerNote ? <p className="vm-footer__note">{config.footerNote}</p> : null}
        <p className="vm-footer__rights">{strings.footerRights}</p>
      </div>
    </footer>
  );
}

export default SiteHeader;
