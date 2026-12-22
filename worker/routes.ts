import { LANDING_PAGE_PATHS } from "../shared/landing-pages.ts";

export const LEGAL_ALIASES_308: Record<string, string> = {
  "/privacy-policy": "/privacy",
  "/privacy_policy": "/privacy",
  "/terms-of-use": "/terms",
  "/terms-of-service": "/terms",
  "/tos": "/terms",
  "/legal": "/terms",
  "/cookies": "/cookie",
  "/cookie-policy": "/cookie",
  "/cookie_policy": "/cookie",
  "/refunds": "/refund",
  "/refund-policy": "/refund",
  "/refund_policy": "/refund",
  "/cancellation-refund": "/refund",
  "/acceptable-use-policy": "/acceptable-use",
  "/aup": "/acceptable-use",
  "/acceptable_use": "/acceptable-use",
};

export const PRODUCT_SYNONYMS_301 = [
  "/converter",
  "/text-to-handwriting",
  "/text-to-handwriting-converter",
  "/convert-text-to-handwriting",
  "/convert",
];

/** Retired routes whose content was merged into the home page (permanent 301 to "/"). */
export const HOMEPAGE_REDIRECTS_301 = ["/handwriting-generator"];

export const NOT_DO_PATHS_301 = [
  "/assignment",
  "/text-to-handwriting-assignment",
  "/chatgpt-to-assignment",
  "/exam",
  "/practical-file",
];

export const ACCOUNT_ALIASES_301: Record<string, string> = {
  "/signup": "/register",
  "/sign-up": "/register",
  "/create-account": "/register",
  "/signin": "/login",
  "/sign-in": "/login",
  "/log-in": "/login",
};

export const INDEXABLE_PATHS = [
  "/",
  "/handwriting-styles",
  "/hindi",
  "/pricing",
  "/privacy",
  "/terms",
  "/cookie",
  "/refund",
  "/acceptable-use",
];

/** Page paths served as HTML with 200: prerendered file first, SPA entry
 *  (/index.html) as fallback. Anything outside this set keeps hitting the
 *  404 handler, so unknown paths never get a mistaken 200. */
export const SPA_PATHS = new Set([
  ...INDEXABLE_PATHS,
  // Registered SPA route kept out of the sitemap list above (sitemap output unchanged).
  "/custom-handwriting-generator",
  "/word-to-handwriting",
  "/login",
  "/register",
  // The nine handwriting keyword landing pages, from the shared source of truth.
  ...LANDING_PAGE_PATHS,
]);

export function normalizePath(pathname: string): string {
  if (pathname === "/") return "/";
  const noSlash = pathname.replace(/\/+$/, "");
  return noSlash || "/";
}

/** Page events accepted by POST /api/events. Anything else is rejected with 4xx. */
export const PAGE_EVENT_NAMES = [
  "view_pricing",
  "begin_checkout",
  "preview_generated",
  "export_pdf",
  "export_png",
  "language_switched",
  "quota_hit",
  "acceptable_use_clicked",
] as const;

export type PageEventName = (typeof PAGE_EVENT_NAMES)[number];

export const PAGE_EVENT_NAME_SET: ReadonlySet<string> = new Set(PAGE_EVENT_NAMES);

/** Plan identifiers accepted on an event; mirrors the entitlement plans. */
export const PAGE_EVENT_PLAN_IDS = ["guest_free", "free", "pro"] as const;

export type PageEventPlanId = (typeof PAGE_EVENT_PLAN_IDS)[number];

export const PAGE_EVENT_PLAN_ID_SET: ReadonlySet<string> = new Set(PAGE_EVENT_PLAN_IDS);

/** Hard caps so a single event row and its payload stay small. */
export const PAGE_EVENT_LIMITS = {
  bodyBytes: 4096,
  path: 512,
  surface: 64,
} as const;
