import type { ComponentType } from "react";
import type { NativePageProps } from "@/lib/content";
import { HomePage } from "./HomePage";
import { PricingPage } from "./PricingPage";
import { ContactPage } from "./ContactPage";
import { LegalPage } from "./LegalPage";
import { TransparentOverlayPage } from "./TransparentOverlayPage";
import { VsAiVideoGeneratorPage } from "./VsAiVideoGeneratorPage";

export type NativeRouteKey =
  | "/"
  | "/contact/"
  | "/pricing/"
  | "/privacy/"
  | "/terms/"
  | "/cookies/"
  | "/refund/"
  | "/transparent-overlay/"
  | "/vs/ai-video-generator/";

export type NativeRouteComponent = ComponentType<NativePageProps>;

export const nativeRoutes: Record<NativeRouteKey, NativeRouteComponent> = {
  "/": HomePage,
  "/contact/": ContactPage,
  "/pricing/": PricingPage,
  "/privacy/": LegalPage,
  "/terms/": LegalPage,
  "/cookies/": LegalPage,
  "/refund/": LegalPage,
  "/transparent-overlay/": TransparentOverlayPage,
  "/vs/ai-video-generator/": VsAiVideoGeneratorPage,
};

export default nativeRoutes;
