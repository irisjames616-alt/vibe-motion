// /terms/ — the terms of service, from content/terms.json.

import type { NativePageProps } from "@/lib/content";
import { LegalPage } from "./LegalPage";

export function TermsPage(props: NativePageProps) {
  return <LegalPage {...props} />;
}
