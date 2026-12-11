// /transparent-overlay/ — the video overlay generator page (a tool variant),
// from content/transparent-overlay.json. The copy is fixed; this component
// lays it out with the site's shared PageRenderer like its sibling content
// routes.

import type { NativePageProps } from "@/lib/content";
import { PageRenderer } from "@/components/PageRenderer";

// /transparent-overlay/ renders through the shared PageRenderer, the same
// path as /refund/, /privacy/, /terms/, /cookies/ and /contact/: the copy in
// content/transparent-overlay.json is fixed, this component only lays it out
// with the site's design system.
export function TransparentOverlayPage({ route, content, config }: NativePageProps) {
  return <PageRenderer route={route} content={content} config={config} />;
}
