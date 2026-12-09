// /cookies/ — the cookie policy, from content/cookies.json.

import type { NativePageProps } from "@/lib/content";
import { LegalPage } from "./LegalPage";

export function CookiesPage(props: NativePageProps) {
  return <LegalPage {...props} />;
}
