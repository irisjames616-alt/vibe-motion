/* The home page's "Before and after" diagram: the stack a visitor builds in
 * their editor, drawn in HTML and CSS — no image, no import. Facts come from
 * the approved copy (content/home.json, before-and-after): the clip track, two
 * WebM overlay tracks, where each sits, and the one thing before and after. */

const TRACKS: Array<{
  readonly step: string;
  readonly name: string;
  readonly note: string;
  readonly kind: "base" | "overlay";
}> = [
  { step: "Before", name: "Base clip — your footage", note: "the shot you already have", kind: "base" },
  { step: "After", name: "Overlay track 1 — WebM with alpha", note: "headline, slides up", kind: "overlay" },
  { step: "After", name: "Overlay track 2 — WebM with alpha", note: "badge, holds", kind: "overlay" },
];

export function LayerDiagram() {
  return (
    <figure className="vm-layer-diagram">
      <ul className="vm-layer-diagram__tracks">
        {TRACKS.map((track) => (
          <li key={track.name} className={`vm-layer-diagram__track vm-layer-diagram__track--${track.kind}`}>
            <span className="vm-layer-diagram__step">{track.step}</span>
            <span className="vm-layer-diagram__name">{track.name}</span>
            <span className="vm-layer-diagram__note">{track.note}</span>
          </li>
        ))}
      </ul>
      <figcaption className="vm-layer-diagram__caption">
        Each WebM overlay is a separate track, so you set its in and out points on its own without touching the clip
        underneath.
      </figcaption>
    </figure>
  );
}
