// The words the site's own code writes, in every language the site serves.
//
// Page copy lives in content/*.json. Everything else a visitor reads comes
// from here: a tool's labels, buttons, placeholders, progress and result
// states, error messages and their fixes, aria-labels, the header's and the
// footer's own words. A component never writes a sentence inline.
//
// How a page uses it: the page (a server component) knows its language
// (the resolved locale's code, or siteConfig.language) and passes
// `uiStringsFor(language)` to its "use client" tool as a prop; the tool
// renders `t.someKey`. This module imports no config, so a client component
// that does import it ships only these strings, never lib/site-config.json.
// A new language is then a data change: add its entry below and its pages
// under /{code}/, and no component changes.

/**
 * The words a tool writes inside its own component. Keys live beside the tool
 * (components/native/overlay-strings.ts), so the tool ships only its own
 * strings; the shared chrome keys below stay the ones the site's components
 * read (uiStringsFor() spreads this map back in, so every consumer keeps one
 * shape).
 */
export type ToolUiStrings = {
  toolDownloadWebmUnsupported: string;
  toolDownloadWebmReady: string;
  toolKindButton: string;
  toolKindLowerThird: string;
  toolKindNotification: string;
  toolKindTitle: string;
  toolStatusEmpty: string;
  toolStatusWorking: string;
  toolStatusReady: string;
  toolStatusPaused: string;
  toolStatusRecording: string;
  toolDurationLabel: string;
  toolTypeLabel: string;
  toolWarningShort: string;
  toolPlay: string;
  toolPause: string;
  toolReplay: string;
  toolReset: string;
  toolDownloadWebm: string;
  toolDownloadPng: string;
  toolPrivacyLine: string;
  toolAriaStage: string;
  toolAriaPlay: string;
  toolAriaPause: string;
  toolAriaReplay: string;
  toolProgressLabel: string;
  toolResultLabel: string;
  toolResultEmpty: string;
  toolPrivacyNote: string;
  toolDownloadPngReady: string;
  toolDownloadWebmUnsupported: string;
  toolDownloadWebmReady: string;
  toolKindButton: string;
  toolKindLowerThird: string;
  toolKindNotification: string;
  toolKindTitle: string;
  toolStatusEmpty: string;
  toolStatusWorking: string;
  toolStatusReady: string;
  toolStatusRecording: string;
  toolStatusUnsupported: string;
};

const primary = {
  // chrome
  skipToContent: "Skip to content",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  siteNavLabel: "Main",
  footerNavLabel: "Footer",
  navMenuLabel: "Menu",

  // home tool
  toolLabel: "Describe the clip",
  toolPlaceholder:
    "e.g. subscribe button that pops in with a bell, neon lower third with my handle",
  toolHint:
    "Runs in your browser — nothing is uploaded. No sign-up, no daily limit.",
  toolActionNotReady: "Describe what the clip should do",
  toolActionReady: "Make this clip",
  toolActionWorking: "Rendering…",
  toolActionAgain: "Make another clip",
  toolExampleLabel: "Try an example",
  toolExampleOne: "Subscribe button with a bell",
  toolExampleTwo: "Neon lower third",
  toolExampleThree: "Stream countdown",
  toolExportLabel: "Download WebM",
  toolExportHint: "Transparent background · runs on your own device",
  toolStatusIdle: "",
  toolStatusReading: "Reading your description…",
  toolStatusBuilding: "Building the overlay…",
  toolStatusRendering: "Rendering frames…",
  toolStatusDone: "Ready — drag it into your timeline.",
  toolStatusExporting: "Encoding WebM…",
  toolStatusExported: "Downloaded.",
  toolErrorEmpty: "Write what the overlay should say and do first.",
  toolErrorLong: "That description is too long for one clip. Trim it to a sentence or two.",
  toolErrorExport: "This browser could not encode the WebM. Try Chrome or Edge.",

  // overlay preview (the /transparent-overlay/ tool): the tool writes these
  // from its own module (components/native/overlay-strings.ts); they are listed
  // here too so every key one language may fill stays in this one type.
  toolKindButton: "Subscribe button",
  toolKindLowerThird: "Lower third",
  toolKindNotification: "Notification sticker",
  toolKindTitle: "Animated title",
  toolStatusEmpty: "Describe the overlay first.",
  toolStatusWorking: "Drawing your overlay…",
  toolStatusReady: "Playing — use Pause to stop it in place.",
  toolStatusPaused: "Paused.",
  toolStatusRecording: "Recording the WebM…",
  toolDurationLabel: "Length",
  toolTypeLabel: "Overlay type",
  toolWarningShort: "Short prompts still work — at least 12 characters reads best.",
  toolPlay: "Play",
  toolPause: "Pause",
  toolReplay: "Replay",
  toolReset: "Reset",
  toolDownloadWebm: "Download WebM",
  toolDownloadPng: "Download PNG frame",
  toolPrivacyLine: "Drawn in your browser — nothing is uploaded.",
  toolAriaStage: "Motion graphics preview stage",
  // The overlay tool's own words (components/native/overlay-strings.ts) are
  // merged in uiStringsFor(); these are the fallbacks for a language it has no
  // entry for, so every key UiStrings names always resolves.
  toolKindButton: "Button",
  toolKindLowerThird: "Lower third",
  toolKindNotification: "Notification",
  toolKindTitle: "Title",
  toolStatusEmpty: "Nothing to render yet.",
  toolStatusWorking: "Rendering your overlay…",
  toolStatusReady: "Ready to download.",
  toolStatusRecording: "Recording the WebM download…",
  toolStatusUnsupported:
    "WebM export needs Chrome or Edge — PNG frame works in every browser.",
  toolDownloadPngReady: "Download PNG ready",
  toolDownloadWebmUnsupported:
    "WebM export needs Chrome or Edge — PNG frame works in every browser.",
  toolDownloadWebmReady: "WebM download ready",
  toolAriaPlay: "Play preview",
  toolAriaPause: "Pause preview",
  toolAriaReplay: "Replay preview",
  toolProgressLabel: "Render progress",
  toolResultLabel: "Your clip",
  toolResultEmpty: "Your clip appears here once it renders.",
  toolPrivacyNote: "No file leaves your device.",
  toolDownloadPngReady: "Download PNG ready",
  toolDownloadWebmUnsupported:
    "WebM export needs Chrome or Edge — PNG frame works in every browser.",
  toolDownloadWebmReady: "WebM download ready",

  // the tool's head, groups and result actions
  toolHeadLabel: "Motion clip",
  toolHeadHint: "Type a line of text and a short description of the motion — the clip is built in your browser.",
  toolFormatLabel: "Format",
  toolAspectLabel: "Aspect",
  toolNoteDownloaded: "Downloaded.",
  toolNoteMp4: "This browser saved the SVG frame instead — open it in a video editor to finish the MP4.",
  toolStatusReadyHint: "Ready when you are.",
  toolIdleHint: "Describe the clip to begin.",

  // contact form
  contactNameLabel: "Name (optional)",
  contactEmailLabel: "Email for the reply",
  contactSubjectLabel: "Subject",
  contactMessageLabel: "Message",
  contactSubmit: "Send message",
  contactSending: "Sending…",
  contactSent: "Message stored. We'll reply to {email}.",
  contactFailed: "Could not send right now. Email us at {email} instead.",
  contactFailedNoEmail: "Could not send right now. Try again in a moment — your message stays in the box below.",
  contactEmailInvalid: "Enter an email address we can reply to.",
  contactMessageInvalid: "Write a message first.",
  contactReplyTo: "Or email {email} directly.",

  // pricing (free-first launch: no checkout)
  pricingNotice:
    "Payments are not connected yet. Every plan below is listed so you can see what each includes; nothing can be bought today.",
  // the plan names the tool's result shows, and the page words around them
  toolFormatChipWebm: "WebM — runs everywhere",
  toolFormatChipMp4: "MP4 — your editor reads this",
  toolAspectChip16: "16:9 — a video frame",
  toolAspectChip9: "9:16 — a phone",
  toolAspectChip1: "1:1 — square",
  toolExportWebm: "Download WebM",
  toolExportMp4: "Download MP4",

  pricingTierFree: "Free",
  pricingComingSoon: "Coming soon",
  pricingRecommended: "Recommended",
  // A plan's one-line benefit, lifted to a readable line by the page
  // (its spec already says the same thing: "10 renders · MP4 + WebM…").
  pricingPlanFeature: "Includes: {spec}",

  // generic
  loading: "Loading…",
  backToTool: "Back to the tool",

  // shared page furniture
  faqTitle: "Questions",
  contactFormTitle: "Send a message",
  contactRoutesTitle: "Where each kind of message goes",
} satisfies Record<string, string>;

export type UiStringKey = keyof typeof primary;
export type UiStrings = Record<UiStringKey, string>;

/** Each secondary language, keyed by its locale code ("es", "pt"). Written
 * for that market, not translated word for word: its examples, units and
 * genres are the ones its visitors know. A key left out shows the primary
 * text, which QA reports on that locale's pages. */
const translations: Record<string, Partial<UiStrings>> = {};

/** The strings of one language, the primary text filling any key it lacks. */
export function uiStringsFor(language: string): UiStrings {
  const code = (language || "").trim().toLowerCase();
  const own = translations[code] ?? translations[code.split("-")[0]] ?? {};
  const tool: Partial<UiStrings> = overlayStringsFor(language);
  // `as UiStrings`: the overlay keys are the site's primary text (their own
  // `language` entry fills a gap), which is the type this function promises.
  return { ...primary, ...tool, ...own } as UiStrings;
}

/** Fill "{name}" slots: formatMessage(t.toolErrorTooLarge, { limit: "50 MB" }). */
export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (slot, name: string) => (name in values ? String(values[name]) : slot));
}

/** A number as this language writes it (1,234.5 or 1.234,5). */
export function formatNumber(value: number, language: string, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(language || "en", options).format(value);
}

/** A price in its own currency, as this language writes it (R$ 29,90, 9,99 €). */
export function formatPrice(amount: number, currency: string, language: string): string {
  return new Intl.NumberFormat(language || "en", { style: "currency", currency }).format(amount);
}
