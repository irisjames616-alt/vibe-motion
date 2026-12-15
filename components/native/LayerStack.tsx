/* The home page's "free vs cloud" and "export" figures, drawn in HTML and CSS
 * — no image, no import. Every fact comes from the approved copy in
 * content/home.json: the free result is made on the device and never leaves it,
 * the cloud render sends the input to the site's server, the export is a WebM
 * with a transparent alpha channel at 1920x1080, and the editor reads it on a
 * track above the footage. */

import { LinkBody } from "./LinkBody";

const VARIANTS = {
  free: {
    caption:
      "Free results run on your device; cloud renders are the heavier jobs. Every line here is a fact from this section's copy.",
    rows: [
      { step: "Local", name: "File never uploaded", note: "Free results are made on your device, so the file never leaves it." },
      { step: "Local", name: "Local download", note: "The result lands in your downloads, ready to stack above your footage." },
      { step: "Local", name: "Browser, not the OS", note: "Browser limits decide what a free result can do. Cloud renders take the heavier jobs." },
    ],
  },
  export: {
    caption:
      "Download it as a WebM at 1920x1080 and drop it on a track above your footage — the alpha channel carries the transparency, so the shot underneath is never touched.",
    rows: [
      { step: "Format", name: "WebM with a transparent alpha channel", note: "1920x1080." },
      { step: "Plays", name: "Sits on top of any clip", note: "CapCut, Premiere, DaVinci Resolve or Final Cut, with no green screen." },
      { step: "After", name: "It composites straight on the footage", note: "Bring it into your edit; the shot underneath is never touched." },
    ],
  },
  questions: {
    caption:
      "Most people arrive with four questions; this section answers the two about price and where the file plays, and hands the rest to the pricing page.",
    rows: [
      { step: "Free", name: "Results made on your device run free", note: "No sign-up and no daily cap; cloud renders sit alongside them as the paid option." },
      { step: "Plays", name: "Wherever an editor reads WebM", note: "Every timeline listed above." },
      { step: "Plans", name: "What the plans cover, what cloud rendering adds", note: "And what each tier costs — on the [pricing page](/pricing/)." },
    ],
  },
} as const;

export type LayerStackVariant = keyof typeof VARIANTS;

export function LayerStack({ variant }: { variant: LayerStackVariant }) {
  const { caption, rows } = VARIANTS[variant];
  return (
    <figure className="vm-layer-stack">
      <ul className="vm-layer-stack__rows">
        {rows.map((row) => (
          <li key={row.name} className="vm-layer-stack__row">
            <span className="vm-layer-stack__step">{row.step}</span>
            <span className="vm-layer-stack__name">{row.name}</span>
            <span className="vm-layer-stack__note"><LinkBody body={row.note} /></span>
          </li>
        ))}
      </ul>
      <figcaption className="vm-layer-stack__caption">{caption}</figcaption>
    </figure>
  );
}

export default LayerStack;
