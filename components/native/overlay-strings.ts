// The words /transparent-overlay/'s own tool writes. Kept beside the tool so
// the component ships only its own strings; the site chrome keys stay in
// lib/ui-strings.ts (which imports this map back into uiStringsFor, so the
// page still passes one strings prop into the tool).
//
// A new language is a data change here: add its entry to `overlayTranslations`
// and the component changes nothing.
import type { ToolUiStrings } from "@/lib/ui-strings";

/** Every string the overlay tool writes, in the site's primary language. */
export const overlayStrings: Record<keyof ToolUiStrings, string> = {
  toolKindButton: "Subscribe button",
  toolKindLowerThird: "Lower third",
  toolKindNotification: "Notification sticker",
  toolKindTitle: "Animated title",
  toolStatusEmpty: "Describe the overlay first.",
  toolStatusWorking: "Drawing your overlay…",
  toolStatusReady: "Playing — use Pause to stop it in place.",
  toolStatusPaused: "Paused.",
  toolStatusRecording: "Recording the WebM…",
  toolStatusUnsupported: "This browser can't export WebM — a PNG frame still works.",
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
  toolAriaPlay: "Play preview",
  toolAriaPause: "Pause preview",
  toolAriaReplay: "Replay preview",
  toolProgressLabel: "Render progress",
  toolResultLabel: "Your clip",
  toolResultEmpty: "Your clip appears here once it renders.",
  toolPrivacyNote: "No file leaves your device.",
  toolDownloadPngReady: "Download PNG ready",
  toolDownloadWebmUnsupported: "WebM export needs Chrome or Edge — PNG frame works in every browser.",
  toolDownloadWebmReady: "WebM download ready",
};

/** Every tool-owned string, by language code: a language the site adds fills
 * its entries here (see ui-strings.ts); an unknown code falls back to the
 * primary English map above. */
const overlayTranslations: Record<string, Partial<Record<keyof ToolUiStrings, string>>> = {};

/**
 * The overlay tool's words in one language, primary text filling any gap.
 * It omits keys that are not the tool's own (no toolKind or toolStatus), which
 * lib/ui-strings.ts fills from its own primary map, so UiStrings is complete.
 */
export function overlayStringsFor(language: string): Partial<Record<keyof ToolUiStrings, string>> {
  const code = (language || "").trim().toLowerCase();
  const own = overlayTranslations[code] ?? overlayTranslations[code.split("-")[0]] ?? {};
  return { ...overlayStrings, ...own };
}
