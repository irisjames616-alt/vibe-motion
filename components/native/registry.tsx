import type { ComponentType } from "react";
import type { NativePageProps } from "@/lib/content";
import { HomePage } from "./HomePage";
import { PricingPage } from "./PricingPage";
import { ContactPage } from "./ContactPage";
import { LegalPage } from "./LegalPage";
import { OverlayMaker } from "./OverlayMaker";

export type NativeRouteKey =
  | "/"
  | "/transparent-overlay/"
  | "/contact/"
  | "/pricing/"
  | "/privacy/"
  | "/terms/"
  | "/cookies/"
  | "/refund/";

// A native page takes the route's props (content-driven pages); a
// self-contained tool such as OverlayMaker may additionally read the site's
// UI strings through a `strings` prop of its own.
export type NativeRouteComponent = ComponentType<NativePageProps>;

export const nativeRoutes: Record<NativeRouteKey, NativeRouteComponent> = {
  "/": HomePage,
  "/transparent-overlay/": OverlayMaker,
  "/contact/": ContactPage,
  "/pricing/": PricingPage,
  "/privacy/": LegalPage,
  "/terms/": LegalPage,
  "/cookies/": LegalPage,
  "/refund/": LegalPage,
};

export default nativeRoutes;
