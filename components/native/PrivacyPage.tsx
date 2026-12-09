// /privacy/ — the privacy policy, from content/privacy.json.

import type { NativePageProps } from "@/lib/content";
import { LegalPage } from "./LegalPage.tsx";

export function PrivacyPage({ content, config }: NativePageProps) {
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
