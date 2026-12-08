/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "Northwell Precision Manufacturing",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"},{"label":"Services","href":"/services"},{"label":"Service Areas","href":"/service-areas"}] },
    cta: {"label":"Request a Manufacturing Quote","href":"/contact","action":"navigate","target":"/contact","variant":"pill"},
    topBar: {"background":"#3871b0","phone":"+1 (614) 555-0142","email":"sales@northwellprecision.example","promoText":"Columbus, Ohio, United States · Columbus · Cleveland · Cincinnati · Dayton · Indianapolis · Detroit · Pittsburgh · Chicago · United States"},
    headerBackground: "#f8fafc",
    navAlignment: "center",
  },
  footer: {
    siteName: "Northwell Precision Manufacturing",
    columns: [{"title":"Services","links":[{"label":"All Services","href":"/services"}]},{"title":"Service Areas","links":[{"label":"All Service Areas","href":"/service-areas"},{"label":"Columbus","href":"/contact?area=columbus"},{"label":"Cleveland","href":"/contact?area=cleveland"},{"label":"Cincinnati","href":"/contact?area=cincinnati"},{"label":"Dayton","href":"/contact?area=dayton"}]},{"title":"Company","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"}]}],
    footerVariants: [],
    backgroundColor: "#f1f5f9",
    logoImageSrc: "/assets/brand/logo.png",
    contact: {"phone":"+1 (614) 555-0142","serviceAreas":["Columbus, Ohio, United States","Columbus","Cleveland","Cincinnati","Dayton","Indianapolis","Detroit","Pittsburgh","Chicago","United States"],"email":"sales@northwellprecision.example"},
    legal: "© 2026 Northwell Precision Manufacturing. All rights reserved.",
  },
};
