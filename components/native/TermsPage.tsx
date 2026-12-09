// /terms/ — the terms of service, from content/terms.json.

import type { NativePageProps } from "@/lib/content";
import { LegalPage } from "./LegalPage.tsx";

export function TermsPage({ content, config }: NativePageProps) {
  return (
    <LegalPage
      content={content}
      config={config}
      heading={content.h1}
      lede={content.heroText}
      sections={content.sections}
      faq={content.faq}
    />
  );
}
