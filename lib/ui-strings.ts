// Every string a visitor reads that the site's own code writes: tool labels,
// states, errors, button words, chrome. Keyed by a flat id, one table for the
// site's language. Pages hand a page's strings to their client tools, so a
// component never reaches for lib/site-config.

export type OverlayKind = "button" | "lower_third" | "notification" | "title";

export type UiStrings = {
  siteName: string;
  skipToContent: string;
  nav: Record<string, string>;
  menuLabel: string;
  menuOpen: string;
  menuClose: string;
  mobileMenuLabel: string;
  footerTagline: string;
  footerNote: string;
  footerRights: string;
  footerNoteShipping: string;
  footerBackToTop: string;

  /** The overlay maker's own surface. */
  "overlay-preview": {
    toolHeadLabel: string;
    toolHeadHint: string;
    toolLabel: string;
    toolPlaceholder: string;
    toolType(kind: OverlayKind): string;
    toolDurationLabel: string;
    toolTypeLabel: string;
    toolActionNotReady: string;
    toolActionReady: string;
    toolHint: string;
    toolStatusIdle: string;
    toolStatusEmpty: string;
    toolStatusWorking: string;
    toolStatusPaused: string;
    toolStatusRecording: string;
    toolStatusReady: string;
    toolStatusFailed: string;
    toolProgressLabel: string;
    toolPause: string;
    toolPlay: string;
    toolReplay: string;
    toolPrivacyLine: string;
    toolError: string;
    toolDownloadPng: string;
    toolDownloadWebm: string;
    toolReset: string;
    toolShare: string;
    toolCopied: string;
    toolShareUnavailable: string;
    toolDownloadPngReady: string;
    toolDownloadWebmReady: string;
    toolDownloadWebmUnsupported: string;
    toolWarningShort: string;
    toolKindLowerThird: string;
    toolKindButton: string;
    toolKindNotification: string;
    toolKindTitle: string;
  };

  paywall: {
    waitLabel: string;
    waitBody(freeSeconds: number, paidSeconds: number): string;
    freeLabel: string;
    paidLabel: string;
    offerTitle: string;
    offerBullets: string[];
    offerButton: string;
    offerTerms: string;
    offerSecondary: string;
    offerFoot: string;
    offerFoot2: string;
    limitTitle: string;
    limitBody(free: number, paid: number, unit: string): string;
    limitFree: string;
    limitPaid: string;
    limitWorkaround: string;
    dismissLabel: string;
    notNowLabel: string;
    notNow: string;
  };

  contact: {
    formNameLabel: string;
    formNamePlaceholder: string;
    formEmailLabel: string;
    formEmailPlaceholder: string;
    formSubjectLabel: string;
    formSubjectPlaceholder: string;
    formMessageLabel: string;
    formMessagePlaceholder: string;
    formSubmit: string;
    formSending: string;
    formSent: string;
    formFailed: string;
    formStored: string;
    formRateLimited: string;
    formUnavailable: string;
    formEmailInvalid: string;
  };
};

const en: UiStrings = {
  siteName: "Vibe Motion",
  skipToContent: "Skip to content",

  nav: {
    home: "Home",
    pricing: "Pricing",
    contact: "Contact",
    privacy: "Privacy",
    terms: "Terms",
    cookies: "Cookies",
    refund: "Refunds",
  },
  menuLabel: "Site menu",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  mobileMenuLabel: "Site menu",
  footerTagline: "Motion overlays you render in the browser, then drop into any video.",
  footerNote:
      "Free renders carry a small Vibe Motion mark; paid plans render without it.",
  footerRights: "© 2026 Vibe Motion. Run by its owner, independently.",
  footerNoteShipping: "",
  footerBackToTop: "Back to top",

  "overlay-preview": {
    toolHeadLabel: "Overlay maker",
    toolHeadHint: "Write the words, pick the style, render the clip.",
    toolLabel: "Text on the overlay",
    toolPlaceholder: "Live now",
    toolType: (kind) =>
      kind === "lower_third"
        ? "Lower third"
        : kind === "button"
          ? "Subscribe button"
          : kind === "notification"
            ? "Notification sticker"
            : "Animated title",
    toolDurationLabel: "Clip length",
    toolTypeLabel: "Overlay style",
    toolActionNotReady: "Write the words first",
    toolActionReady: "Render this overlay",
    toolHint: "Write the words, pick the style, render the clip.",
    toolStatusIdle: "Waiting for your text",
    toolStatusEmpty: "Type the words and press Render overlay.",
    toolStatusWorking: "Rendering",
    toolStatusPaused: "Paused",
    toolStatusRecording: "Playing",
    toolStatusReady: "Ready to download",
    toolStatusFailed: "Render failed",
    toolProgressLabel: "Render progress",
    toolPause: "Pause",
    toolPlay: "Play",
    toolReplay: "Replay",
    toolPrivacyLine: "Your text stays in this browser. Nothing is uploaded.",
    toolError: "That render did not finish. Check the text and try again.",
    toolDownloadPng: "Download PNG",
    toolDownloadWebm: "Download WebM",
    toolReset: "Start over",
    toolShare: "Copy share link",
    toolCopied: "Link copied",
    toolShareUnavailable: "Copying is not available in this browser.",
    toolDownloadPngReady: "PNG ready to download",
    toolDownloadWebmReady: "WebM ready to download",
    toolDownloadWebmUnsupported: "This browser cannot render WebM here — use the PNG.",
    toolWarningShort: "Keep the text under 40 characters so it stays legible.",
    toolKindLowerThird: "Lower third",
    toolKindButton: "Subscribe button",
    toolKindNotification: "Notification sticker",
    toolKindTitle: "Animated title",
  },

  paywall: {
    waitLabel: "Rendering",
    waitBody: (freeSeconds, paidSeconds) =>
      `Free renders take about ${freeSeconds}s. Starter renders this in about ${paidSeconds}s.`,
    freeLabel: "Free",
    paidLabel: "Starter",
    offerTitle: "Your result, without the free plan's limits",
    offerBullets: [
      "20 renders a month, watermark-free",
      "1080p exports and transparent WebM alpha",
      "Renders without the free plan's queue",
    ],
    offerButton: "Get Starter Pack — $7.99",
    offerTerms: "$7.99 once for 20 renders. No subscription.",
    offerSecondary: "Compare Creator and Studio",
    offerFoot: "Free: 10 watermarked 720p exports a month.",
    offerFoot2: "Starter Pack lifts every one of those.",
    limitTitle: "The free plan stops here",
    limitBody: (free, paid, unit) =>
      `Free allows ${free} ${unit}. Starter allows ${paid} ${unit}.`,
    limitFree: "Free",
    limitPaid: "Starter",
    limitWorkaround: "Trim the clip to fit, or start Starter.",
    dismissLabel: "Dismiss",
    notNowLabel: "Not now",
    notNow: "Not now",
  },

  contact: {
    formNameLabel: "Name (optional)",
    formNamePlaceholder: "Alex",
    formEmailLabel: "Email for the reply",
    formEmailPlaceholder: "you@example.com",
    formSubjectLabel: "Subject (optional)",
    formSubjectPlaceholder: "A result that looks wrong",
    formMessageLabel: "Message",
    formMessagePlaceholder: "What you gave the tool, and what you expected back.",
    formSubmit: "Send message",
    formSending: "Sending…",
    formSent: "Message sent. The owner replies by email.",
    formStored: "Your message was stored.",
    formFailed: "That message did not send. Try again.",
    formRateLimited: "Too many messages just now. Try again in an hour.",
    formUnavailable: "The message service is not reachable right now.",
    formEmailInvalid: "Add an email address so the owner can reply.",
  },
};

const tables: Record<string, UiStrings> = { en };

/** The site's strings for one language; the primary language when unknown. */
export function uiStringsFor(language: string): UiStrings {
  return tables[language] ?? tables.en;
}
