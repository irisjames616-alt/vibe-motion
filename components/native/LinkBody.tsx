import type { ReactNode } from "react";

/** Body copy may carry `[label](/href)` links; this turns them into anchors
 * without touching a single word of the approved copy. */
export function LinkBody({ body }: { body: string }) {
  const parts = body.split(/(\[[^\]]+\]\([^)\s]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (m) {
          return (
            <a key={i} href={m[2]}>
              {m[1]}
            </a>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

export default LinkBody;
