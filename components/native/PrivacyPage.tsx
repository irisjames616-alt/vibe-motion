// /privacy/ — the privacy policy, from content/privacy.json.

import type { NativePageProps } from "@/lib/content";
import { LegalPage } from "./LegalPage";

export function PrivacyPage(props: NativePageProps) {
  return <LegalPage {...props} />;
}
