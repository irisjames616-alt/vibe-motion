/* The home page's "where the tool stops and the rest takes over" diagram: a
 * pipeline of stages drawn in HTML and CSS — no image, no import. Every stage
 * line is a phrase from the approved copy (content/home.json, sections[
 * "text-to-motion"].diagramStages), and the diagram sits between two prose
 * runs so a scanner landing mid-section has the thing the text describes. */

export type VsStage = {
  readonly stage: string;
  readonly body: string;
  readonly kind: "ours" | "theirs";
};

export function VsDiagram({ stages }: { stages: readonly VsStage[] }) {
  return (
    <figure className="vm-vs-diagram">
      <ul className="vm-vs-diagram__flow">
        {stages.map((stage) => (
          <li key={stage.body} className={`vm-vs-diagram__stage vm-vs-diagram__stage--${stage.kind}`}>
            <span className="vm-vs-diagram__stage-name">{stage.stage}</span>
            <span className="vm-vs-diagram__stage-body">{stage.body}</span>
          </li>
        ))}
      </ul>
      <figcaption className="vm-vs-diagram__caption">
        Where the tool stops, and what the rest of the job asks for: read the line, then go back to the clip.
      </figcaption>
    </figure>
  );
}

/** The approved copy set as parts: each phrase a landing spot, each sentence where it already sat.
 *  Every word is kept — this is structure, not a cut. */
export type VsPart = { readonly phrase: string; readonly text: string };

export function VsParts({ parts }: { parts: readonly VsPart[] }) {
  return (
    <div className="vm-vs-parts">
      {parts.map((part) => (
        <div key={part.phrase} className="vm-vs-part">
          <h3 className="vm-vs-part__phrase">{part.phrase}</h3>
          <p className="vm-vs-part__text">{part.text}</p>
        </div>
      ))}
    </div>
  );
}

export default VsDiagram;
