"use client";

// The site's chrome: the skip link, the header and the footer.
//
// The platform paints nothing — this file's look is the site's own (the design
// recipe in components/native/recipe-styles.ts). The chrome contract this file
// keeps: it exports SiteHeader and SiteFooter with these signatures, it reads
// config.nav, config.footerGroups, config.brandLogo and config.footerNote, and
// every link it renders points at a route the site publishes.
//
// This site launches free-first: no account, no sign-in, no checkout. Nothing
// here renders a sign-in control — free use needs no account, so there is no
// AccountArea to hand-build either.

import { usePathname } from "next/navigation";
import type { SiteConfig } from "@/lib/site-config";
import { uiStringsFor } from "@/lib/ui-strings";

/** The route path, normalised: a link to "/pricing/" matches the path "/pricing". */
function normalize(path: string): string {
  const clean = path.split("?")[0].split("#")[0];
  if (clean === "/") return "/";
  return clean.replace(/\/+$/, "");
}

/** The site's own mark: the four-tile check with the play chevron. */
function BrandMark() {
  return (
    <svg className="vm-brand-mark" viewBox="-2.133 -2.133 68.267 68.267" width="28" height="28" aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="8" fill="#0D1220" />
      <rect x="10" y="10" width="14" height="14" fill="#FF6A3D" />
      <rect x="40" y="10" width="14" height="14" fill="#2A3450" />
      <rect x="10" y="40" width="14" height="14" fill="#2A3450" />
      <rect x="40" y="40" width="14" height="14" fill="#FF6A3D" />
      <path d="M18 18 L32 46 L46 18" stroke="#EEF2F8" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The first thing on every page: a skip link that becomes visible on focus. */
export function SkipLink({ label }: { label?: string }) {
  return (
    <a className="vm-skip" href="#vm-main">
      {label ?? "Skip to content"}
    </a>
  );
}

/**
 * The header: the mark and wordmark on the left, the nav links grouped close
 * together, and the account area at the right end of the same row. On a phone
 * the links fold into one menu drawer.
 */
export function SiteHeader({ config, currentPath }: { config: SiteConfig; currentPath?: string }) {
  // The pathname is read here, so aria-current never depends on a page
  // remembering to pass its route in; currentPath stays an optional override.
  const pathname = usePathname();
  const here = normalize(currentPath ?? pathname ?? "/");
  const nav = (config.nav ?? []).filter((item) => item.href);
  const strings = uiStringsFor(config.language || "en");

  return (
    <header className="vm-head">
      <div className="vm-head-inner">
        <a className="vm-brand" href="/" aria-label={`${config.brandName} — home`}>
          {config.brandLogo ? <img className="vm-brand-img" src={config.brandLogo} alt="" width="28" height="28" /> : <BrandMark />}
          <span className="vm-brand-name">{config.brandName}</span>
        </a>

        <nav className="vm-nav" aria-label="Primary">
          <ul>
            {nav.map((item) => {
              const target = normalize(item.href);
              const active = target === here || (target !== "/" && here.startsWith(target));
              return (
                <li key={item.href}>
                  <a href={item.href} aria-current={active ? "page" : undefined}>
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <a className="vm-head-cta" href={here === "/" ? "#vm-tool" : "/#vm-tool"}>
          Make a clip
        </a>

        <details className="vm-menu">
          <summary aria-label={strings.navMenuLabel}>{strings.navMenuLabel}</summary>
          <div className="vm-menu-panel">
            <ul>
              {nav.map((item) => {
                const target = normalize(item.href);
                const active = target === here || (target !== "/" && here.startsWith(target));
                return (
                  <li key={item.href}>
                    <a href={item.href} aria-current={active ? "page" : undefined}>
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </details>
      </div>
    </header>
  );
}

/**
 * The footer: the config's own link groups, then the config's footer note and
 * the small print. Every route the site publishes appears in a group here, so
 * no page is unreachable.
 */
export function SiteFooter({ config }: { config: SiteConfig }) {
  const groups = (config.footerGroups ?? []).filter((group) => group.links?.length);
  return (
    <footer className="vm-foot">
      <div className="vm-foot-inner">
        <div className="vm-foot-groups">
          {groups.map((group) => (
            <div className="vm-foot-group" key={group.title}>
              <h2 className="vm-foot-title">{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {config.footerNote ? <p className="vm-foot-note">{config.footerNote}</p> : null}
      </div>
    </footer>
  );
}
