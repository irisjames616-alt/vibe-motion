// /transparent-overlay/ — the video overlay generator page (a tool variant),
// from content/transparent-overlay.json. The copy is fixed; this component
// lays it out with the site's shared PageRenderer like its sibling content
// routes.

import type { NativePageProps } from "@/lib/content";
import { LegalPage } from "./LegalPage";

// /transparent-overlay/ is the video overlay generator page (a tool variant),
// from content/transparent-overlay.json. Its copy is fixed, so it renders
// through LegalPage — the same document layout /refund/, /privacy/, /terms/
// and /cookies/ use — with the site's header, footer, type and palette.
// LegalPage is handed this page's own route, so the header marks this nav
// item current instead of the first legal route it finds.
export function TransparentOverlayPage(props: NativePageProps) {
  return <LegalPage {...props} />;
}
