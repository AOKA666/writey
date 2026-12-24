import { LANDING_PAGES } from "../../shared/landing-pages.ts";

/** Route Contract: seo-copy-freeze §0 and legal-route-contract.md + PRD §10.1 */

export const INDEXABLE_PATHS = [
  "/",
  "/handwriting-font-generator",
  "/handwriting-ai",
  "/text-to-handwritten",
  "/handwriting-typing",
  "/text-to-handwriting-generator",
  "/handwriting-converter",
  "/free-handwriting-generator",
  "/fake-handwriting-generator",
  "/handwriting-styles",
  "/pdf-to-handwriting",
  "/word-to-handwriting",
  "/custom-handwriting-generator",
  "/hindi",
  "/pricing",
  "/faq",
  "/privacy",
  "/terms",
  "/cookie",
  "/refund",
  "/acceptable-use",
] as const;

export type IndexablePath = (typeof INDEXABLE_PATHS)[number];

export const ACCOUNT_PATHS = ["/login", "/register"] as const;

/** Stitch create-account used /signup on some legal frames; canonicalize to /register. */
export const ACCOUNT_ALIASES: Record<string, string> = {
  "/signup": "/register",
  "/sign-up": "/register",
  "/create-account": "/register",
  "/signin": "/login",
  "/sign-in": "/login",
  "/log-in": "/login",
};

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
] as const;

export const NOT_DO_PATHS_301 = [
  "/assignment",
  "/text-to-handwriting-assignment",
  "/chatgpt-to-assignment",
  "/exam",
  "/practical-file",
] as const;

export type SeoMeta = {
  path: string;
  title: string;
  description: string;
  h1: string;
  robots: "index, follow" | "noindex, nofollow";
  inSitemap: boolean;
};

export const SEO: Record<string, SeoMeta> = {
  "/": {
    path: "/",
    title: "Free Text to Handwriting Converter Online — PDF & PNG, No Sign-Up | Niblume",
    description:
      "Convert text to handwriting online, free and without an account: paste English or Hindi text, preview the page, and export a watermark-free PDF or PNG — no sign-up required.",
    h1: "Text to Handwriting Converter",
    robots: "index, follow",
    inSitemap: true,
  },
  "/free-handwriting-generator": {
    path: "/free-handwriting-generator",
    title: "Free Handwriting Generator Online — Preview & Export | Niblume",
    description:
      "Free handwriting generator with no sign-up: preview English or Hindi text in a handwriting style, then export PDF or PNG within the stated Free limits.",
    h1: "Free Handwriting Generator Online",
    robots: "index, follow",
    inSitemap: true,
  },
  "/handwriting-styles": {
    path: "/handwriting-styles",
    title: "Convert Text to Handwriting in 23 Styles | Niblume",
    description:
      "Convert text to handwriting in 23 styles, then preview and export PDF or PNG. Compare Free and Pro looks for English and Hindi.",
    h1: "Convert text to handwriting and preview 23 styles",
    robots: "index, follow",
    inSitemap: true,
  },
  "/custom-handwriting-generator": {
    path: "/custom-handwriting-generator",
    title: "Custom Handwriting Generator — Fonts, Ink and Paper Settings | Niblume",
    description:
      "Build a custom handwriting page: pick a handwriting font, set blue, black or navy ink, choose lined, blank or grid A4 paper, and export a watermark-free PDF or PNG.",
    h1: "Custom Handwriting Generator",
    robots: "index, follow",
    inSitemap: true,
  },
  "/hindi": {
    path: "/hindi",
    title: "Hindi Text to Handwriting Converter | Niblume",
    description:
      "Type Hindi text and turn it into real handwriting styles. Devanagari supported, export as PDF or image.",
    h1: "Hindi Text to Handwriting Converter",
    robots: "index, follow",
    inSitemap: true,
  },
  "/pricing": {
    path: "/pricing",
    title: "Pricing — Free and Pro Plans | Niblume",
    description:
      "Compare Free and Pro plans for handwriting-style page export. Prices are shown in USD. Monthly and yearly subscriptions are available. Applicable taxes will be shown at checkout.",
    h1: "Pricing",
    robots: "index, follow",
    inSitemap: true,
  },
  "/faq": {
    path: "/faq",
    title: "Frequently Asked Questions | Niblume",
    description:
      "Answers about Niblume’s text to handwriting converter: accounts, English and Hindi, PDF and PNG export, plan limits, and acceptable use.",
    h1: "Frequently asked questions",
    robots: "index, follow",
    inSitemap: true,
  },
  "/word-to-handwriting": {
    path: "/word-to-handwriting",
    title: "Word to Handwriting — Paste Document Text and Export PDF | Niblume",
    description:
      "Turn Word document text into a handwriting-style page: copy the text, paste it into the editor, choose a handwriting style and paper, preview it, then export PDF or PNG.",
    h1: "Word to Handwriting from Pasted Text",
    robots: "index, follow",
    inSitemap: true,
  },
  "/acceptable-use": {
    path: "/acceptable-use",
    title: "Acceptable Use | Niblume",
    description:
      "How you may use Niblume’s text to handwriting tool, including allowed uses, academic integrity rules, and features we will not build.",
    h1: "Acceptable Use",
    robots: "index, follow",
    inSitemap: true,
  },
  "/privacy": {
    path: "/privacy",
    title: "Privacy Policy | Niblume",
    description:
      "How Niblume collects, uses, stores, and shares information for guest use, accounts, Google sign-in, subscriptions, and support.",
    h1: "Privacy Policy",
    robots: "index, follow",
    inSitemap: true,
  },
  "/terms": {
    path: "/terms",
    title: "Terms of Use | Niblume",
    description:
      "Terms for using Niblume, including accounts, plan limits, recurring Pro subscriptions, cancellation, refunds, and acceptable use.",
    h1: "Terms of Use",
    robots: "index, follow",
    inSitemap: true,
  },
  "/cookie": {
    path: "/cookie",
    title: "Cookie Policy | Niblume",
    description:
      "How Niblume uses essential cookies and browser storage for guest quota, sessions, Google sign-in, and core functionality.",
    h1: "Cookie Policy",
    robots: "index, follow",
    inSitemap: true,
  },
  "/refund": {
    path: "/refund",
    title: "Refund & Cancellation Policy | Niblume",
    description:
      "How to cancel a Niblume Pro subscription and request an eligible refund, including the first-subscription 7-day refund conditions.",
    h1: "Refund & Cancellation Policy",
    robots: "index, follow",
    inSitemap: true,
  },
  "/login": {
    path: "/login",
    title: "Log in | Niblume",
    description:
      "Log in to keep your monthly quota or upgrade to Pro.",
    h1: "Log in",
    robots: "noindex, nofollow",
    inSitemap: false,
  },
  "/register": {
    path: "/register",
    title: "Create account | Niblume",
    description:
      "Create an account to keep quota across days or subscribe to Pro. Guest and signed-in downloads are watermark-free.",
    h1: "Create account",
    robots: "noindex, nofollow",
    inSitemap: false,
  },
  "/404": {
    path: "/404",
    title: "Page not found | Niblume",
    description:
      "This page is not available. You can go back to the text to handwriting converter, or open Pricing, FAQ, or Acceptable Use.",
    h1: "Page not found",
    robots: "noindex, nofollow",
    inSitemap: false,
  },
};

/** Search landing page group: the shared nine-page definition is the single
 *  source of truth for path, title, description, and H1, so client, prerender,
 *  and Worker stay in sync. */
for (const page of LANDING_PAGES) {
  SEO[page.canonicalPath] = {
    path: page.canonicalPath,
    title: page.title,
    description: page.description,
    h1: page.h1,
    robots: "index, follow",
    inSitemap: true,
  };
}

export type NavLink = { label: string; href: string };

export const PRIMARY_NAV: NavLink[] = [
  { label: "Converter", href: "/#editor" },
  { label: "Text to Handwritten", href: "/text-to-handwritten" },
  { label: "Browse all styles", href: "/handwriting-styles" },
  { label: "Hindi", href: "/hindi" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Acceptable Use", href: "/acceptable-use" },
];

export const FOOTER_LINKS: NavLink[] = [
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Cookie Policy", href: "/cookie" },
  { label: "Refund & Cancellation", href: "/refund" },
  { label: "Acceptable Use", href: "/acceptable-use" },
];

export const FOOTER_OPTIONAL: NavLink[] = [
  { label: "Browse all styles", href: "/handwriting-styles" },
  { label: "Custom handwriting generator", href: "/custom-handwriting-generator" },
  { label: "Hindi support", href: "/hindi" },
  { label: "Open the editor", href: "/#editor" },
];

export const LEGAL_PATHS = [
  "/privacy",
  "/terms",
  "/cookie",
  "/refund",
  "/acceptable-use",
] as const;
