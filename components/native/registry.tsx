import type { ComponentType } from "react";
import type { NativePageProps } from "@/lib/content";
import { HomePage } from "./HomePage";
import { PricingPage } from "./PricingPage";
import { ContactPage } from "./ContactPage";
import { LegalPage } from "./LegalPage";
import { TransparentOverlayPage } from "./TransparentOverlayPage";

export type NativeRouteKey =
  | "/"
  | "/contact/"
  | "/pricing/"
  | "/privacy/"
  | "/terms/"
  | "/cookies/"
  | "/refund/"
  | "/transparent-overlay/";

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
};

export default nativeRoutes;
