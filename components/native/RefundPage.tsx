// /refund/ — the refund policy, from content/refund.json.

import type { NativePageProps } from "@/lib/content";
import { LegalPage } from "./LegalPage";

export function RefundPage(props: NativePageProps) {
  return <LegalPage {...props} />;
}
