/**
 * After Vite build, write a foldered HTML file for each route with title,
 * description, robots, OG, JSON-LD, and a prerendered body (H1 + key prose).
 *
 * Canonical / og:url / JSON-LD absolute URLs are emitted only when
 * SITE_URL / VITE_SITE_URL is a confirmed production origin.
 * Preview and unconfirmed builds are noindex and must not emit https://[DOMAIN]
 * or a preview host as canonical.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { confirmedProductionOrigin, scrubPlaceholderHostUrls } from "../shared/site-origin.ts";
import { buildHomeJsonLd, buildWebPageJsonLd } from "../shared/jsonld.ts";
import { faqItemsFor, pageBody } from "./prerender-body.mjs";
import { LANDING_PAGES } from "../shared/landing-pages.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const indexPath = join(dist, "index.html");
if (!existsSync(indexPath)) {
  console.error("dist/index.html missing. Run vite build first.");
  process.exit(1);
}

const origin = confirmedProductionOrigin(process.env.VITE_SITE_URL || process.env.SITE_URL || "");
const confirmed = Boolean(origin);
const BRAND = "Niblume";

// /pdf-to-handwriting has a dedicated paste-only guide body with the
// homepage editor and related-guide links, rendered instead of the generic
// landing page body so the prerendered HTML contains the full guide.
const CUSTOM_GUIDE_BODIES = {
  "/pdf-to-handwriting": `<main id="main" class="page-wrap">
  <div class="hero-block">
    <h1 class="display-md">PDF to Handwriting from Pasted Text</h1>
    <p class="lede">Niblume does not accept PDF uploads. Extract the lecture or note text from your PDF, paste it into the editor, preview it as a handwriting-style page, and export PDF or PNG.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/#editor">Paste your text in the editor</a></div>
  </div>
  <section class="section copy-card-section"><div class="copy-stack-block">
    <h2>Extract first, then paste — no upload</h2>
    <p class="prose-muted">Niblume does not accept PDF files. There is no upload input on this page or in the editor: the engine only receives the text you paste.</p>
  </div></section>
  <section class="section copy-card-section"><div class="copy-stack-block">
    <h2>Step 1: Extract the text from the PDF</h2>
    <p class="prose-muted">Open the PDF in any reader, select the lecture or note text, and copy it. The goal is the wording only: images, tables, and scanned handwriting are not converted.</p>
  </div></section>
  <section class="section copy-card-section"><div class="copy-stack-block">
    <h2>Step 2: Paste the whole page of text into the editor</h2>
    <p class="prose-muted">Open the <a href="/#editor">homepage text to handwriting editor</a> and paste the copied text in one go. The editor accepts pasted English and Hindi text; there is no file input and no upload.</p>
  </div></section>
  <section class="section copy-card-section"><div class="copy-stack-block">
    <h2>Step 3: Choose the handwriting style and paper</h2>
    <p class="prose-muted">Pick a handwriting style and lined, blank, or grid paper, then adjust margins, line spacing, and ink colour until the preview looks right.</p>
  </div></section>
  <section class="section copy-card-section"><div class="copy-stack-block">
    <h2>Step 4: Preview and export the handwriting page</h2>
    <p class="prose-muted">Read the preview to catch missing words or awkward line breaks, then export the page as PDF or PNG within the Free or Pro plan limits.</p>
  </div></section>
  <section class="section copy-card-section"><div class="copy-stack-block">
    <h2>Related guides</h2>
    <p class="prose-muted">The <a href="/handwriting-converter">handwriting converter</a> guide explains the text-in, page-out conversion in detail, and the <a href="/text-to-handwritten">text to handwritten</a> guide covers making existing typed copy look handwritten. Both link back to the <a href="/#editor">homepage editor</a>, where the conversion itself happens.</p>
  </div></section>
  <p class="footer-meta">
    Contact: <a href="mailto:support@text2handwriting.site">support@text2handwriting.site</a>
    ·
    Privacy: <a href="mailto:privacy@text2handwriting.site">privacy@text2handwriting.site</a>
  </p>
</main>`,
};

const pages = [
  {
    path: "/",
    file: "index.html",
    title: "Free Text to Handwriting Converter Online — PDF & PNG, No Sign-Up | Niblume",
    description:
      "Convert text to handwriting online, free and without an account: paste English or Hindi text, preview the page, and export a watermark-free PDF or PNG — no sign-up required.",
    indexable: true,
    crumbs: [{ name: "Home", path: "/" }],
    jsonLd: "home",
  },
  {
    path: "/custom-handwriting-generator",
    file: "custom-handwriting-generator/index.html",
    title: "Custom Handwriting Generator — Fonts, Ink and Paper Settings | Niblume",
    description:
      "Build a custom handwriting page: pick a handwriting font, set blue, black or navy ink, choose lined, blank or grid A4 paper, and export a watermark-free PDF or PNG.",
    indexable: true,
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Custom handwriting generator", path: "/custom-handwriting-generator" },
    ],
  },
  {
    path: "/word-to-handwriting",
    file: "word-to-handwriting/index.html",
    title: "Word to Handwriting — Paste Document Text and Export PDF | Niblume",
    description:
      "Turn Word document text into a handwriting-style page: copy the text, paste it into the editor, choose a handwriting style and paper, preview it, then export PDF or PNG.",
    indexable: true,
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Word to Handwriting from Pasted Text", path: "/word-to-handwriting" },
    ],
  },
  {
    path: "/hindi",
    file: "hindi/index.html",
    title: "Hindi Text to Handwriting Converter | Niblume",
    description:
      "Type Hindi text and turn it into real handwriting styles. Devanagari supported, export as PDF or image.",
    indexable: true,
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Hindi", path: "/hindi" },
    ],
  },
  {
    path: "/pricing",
    file: "pricing/index.html",
    title: "Pricing — Free and Pro Plans | Niblume",
    description:
      "Compare Free and Pro plans for handwriting-style page export. Prices are shown in USD. Monthly and yearly subscriptions are available. Applicable taxes will be shown at checkout.",
    indexable: true,
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Pricing", path: "/pricing" },
    ],
  },
  {
    path: "/faq",
    file: "faq/index.html",
    title: "Frequently Asked Questions | Niblume",
    description:
      "Answers about Niblume’s text to handwriting converter: accounts, English and Hindi, PDF and PNG export, plan limits, and acceptable use.",
    indexable: true,
    crumbs: [
      { name: "Home", path: "/" },
      { name: "FAQ", path: "/faq" },
    ],
  },
  {
    path: "/privacy",
    file: "privacy/index.html",
    title: "Privacy Policy | Niblume",
    description:
      "How Niblume collects, uses, stores, and shares information for guest use, accounts, Google sign-in, subscriptions, and support.",
    indexable: true,
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Privacy Policy", path: "/privacy" },
    ],
  },
  {
    path: "/terms",
    file: "terms/index.html",
    title: "Terms of Use | Niblume",
    description:
      "Terms for using Niblume, including accounts, plan limits, recurring Pro subscriptions, cancellation, refunds, and acceptable use.",
    indexable: true,
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Terms of Use", path: "/terms" },
    ],
  },
  {
    path: "/cookie",
    file: "cookie/index.html",
    title: "Cookie Policy | Niblume",
    description:
      "How Niblume uses essential cookies and browser storage for guest quota, sessions, Google sign-in, and core functionality.",
    indexable: true,
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Cookie Policy", path: "/cookie" },
    ],
  },
  {
    path: "/refund",
    file: "refund/index.html",
    title: "Refund & Cancellation Policy | Niblume",
    description:
      "How to cancel a Niblume Pro subscription and request an eligible refund, including the first-subscription 7-day refund conditions.",
    indexable: true,
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Refund & Cancellation", path: "/refund" },
    ],
  },
  {
    path: "/acceptable-use",
    file: "acceptable-use/index.html",
    title: "Acceptable Use | Niblume",
    description:
      "How you may use Niblume’s text to handwriting tool, including allowed uses, academic integrity rules, and features we will not build.",
    indexable: true,
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Acceptable Use", path: "/acceptable-use" },
    ],
  },
  {
    path: "/login",
    file: "login/index.html",
    title: "Log in | Niblume",
    description: "Log in to keep your monthly quota or upgrade to Pro.",
    indexable: false,
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Log in", path: "/login" },
    ],
  },
  {
    path: "/register",
    file: "register/index.html",
    title: "Create account | Niblume",
    description:
      "Create an account to keep quota across days or subscribe to Pro. Guest and signed-in downloads are watermark-free.",
    indexable: false,
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Create account", path: "/register" },
    ],
  },
  {
    path: "/404",
    file: "404.html",
    title: "Page not found | Niblume",
    description:
      "This page is not available. You can go back to the text to handwriting converter, or open Pricing, FAQ, or Acceptable Use.",
    indexable: false,
    omitCanonical: true,
    crumbs: [{ name: "Home", path: "/" }],
  },
  // Nine shared handwriting search landing pages; shared/landing-pages.ts is
  // the single source of truth for path, title, and description.
  ...LANDING_PAGES.map((page) => ({
    path: page.canonicalPath,
    file: `${page.slug}/index.html`,
    title: page.title,
    description: page.description,
    indexable: true,
    crumbs: [
      { name: "Home", path: "/" },
      { name: page.h1, path: page.canonicalPath },
    ],
  })),
];


const QA_PANEL_STRINGS = ["Preview only — QA controls", "Reset quota", "Plan: pro"];

function assertPrerendered(page, html, { origin, confirmed }) {
  if (html.includes("https://[DOMAIN]") || /writey\.app/i.test(html) || html.includes("[DOMAIN]")) {
    console.error("Prerender emitted a forbidden placeholder or invented host for", page.path);
    process.exit(1);
  }
  if (/Pending commercial licence/i.test(html)) {
    console.error("Prerender still contains Pending commercial licence for", page.path);
    process.exit(1);
  }
  if (QA_PANEL_STRINGS.some((s) => html.includes(s))) {
    console.error("Prerender includes QA panel strings for", page.path);
    process.exit(1);
  }
  const metaRobots = (html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i) || [])[1] || "";
  if (confirmed && page.indexable) {
    if (metaRobots !== "index, follow") {
      console.error("Production prerender expected index, follow for", page.path, "got", metaRobots);
      process.exit(1);
    }
    const canon = `${origin}${page.path === "/" ? "/" : page.path}`;
    if (!html.includes(`rel="canonical" href="${canon}"`)) {
      console.error("Production prerender missing canonical", canon, "for", page.path);
      process.exit(1);
    }
    if (!html.includes(`property="og:url" content="${canon}"`)) {
      console.error("Production prerender missing og:url", canon, "for", page.path);
      process.exit(1);
    }
    if (!html.includes("support@text2handwriting.site") || !html.includes("privacy@text2handwriting.site")) {
      console.error("Production prerender missing official contact emails for", page.path);
      process.exit(1);
    }
  } else if (!confirmed) {
    if (!/noindex/i.test(metaRobots) || !/nofollow/i.test(metaRobots)) {
      console.error("Preview prerender expected noindex, nofollow for", page.path, "got", metaRobots);
      process.exit(1);
    }
    if (/rel="canonical"/i.test(html) || /property="og:url"/i.test(html)) {
      console.error("Preview prerender must not emit canonical or og:url for", page.path);
      process.exit(1);
    }
  }
  if (page.omitCanonical && (/rel="canonical"/i.test(html) || /property="og:url"/i.test(html))) {
    console.error("404 prerender must not emit canonical or og:url");
    process.exit(1);
  }
}

const source = readFileSync(indexPath, "utf8");

function set(html, tagRe, replacement, insertAfter = "</title>") {
  if (tagRe.test(html)) return html.replace(tagRe, replacement);
  return html.replace(insertAfter, `</title>\n    ${replacement}`);
}

function remove(html, tagRe) {
  return html.replace(tagRe, "");
}

function jsonLdFor(page) {
  if (page.jsonLd === "home") return buildHomeJsonLd({ brand: BRAND, origin, faq: faqItemsFor("/") });
  return buildWebPageJsonLd({
    brand: BRAND,
    origin,
    path: page.path,
    name: page.title,
    crumbs: page.crumbs,
    faq: faqItemsFor(page.path),
  });
}

for (const page of pages) {
  const robots = confirmed && page.indexable ? "index, follow" : "noindex, nofollow";
  const canon = !page.omitCanonical && origin
    ? `${origin}${page.path === "/" ? "/" : page.path}`
    : null;

  let html = source;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${page.title}</title>`);
  html = set(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${page.description.replace(/"/g, "&quot;")}" />`,
  );
  html = set(
    html,
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="${robots}" />`,
  );
  html = set(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${page.title.replace(/"/g, "&quot;")}" />`,
  );
  html = set(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${page.description.replace(/"/g, "&quot;")}" />`,
  );
  html = set(
    html,
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="website" />`,
  );

  if (canon) {
    html = set(html, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canon}" />`);
    html = set(
      html,
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canon}" />`,
    );
  } else {
    html = remove(html, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/);
    html = remove(html, /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>\s*/);
  }
  html = remove(html, /<meta\s+name="writey-canonical-status"\s+content="[^"]*"\s*\/?>\s*/);

  const jsonLd = JSON.stringify(jsonLdFor(page));
  const jsonLdTag = `<script type="application/ld+json" id="writey-jsonld">${jsonLd}</script>`;
  html = set(html, /<script type="application\/ld\+json" id="writey-jsonld">[\s\S]*?<\/script>/, jsonLdTag);

  const body = CUSTOM_GUIDE_BODIES[page.path] ?? pageBody(page.path, { paymentsOpen: confirmed });
  if (!html.includes('<div id="root"></div>') && !html.includes('<div id="root">')) {
    console.error("Could not find #root in template for", page.path);
    process.exit(1);
  }
  html = html.replace(/<div id="root"><\/div>/, `<div id="root">\n      ${body}\n    </div>`);

  html = scrubPlaceholderHostUrls(html);
  assertPrerendered(page, html, { origin, confirmed });

  const dest = join(dist, page.file);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html);
  console.log("prerender", page.path, "->", page.file, confirmed ? "production-origin" : "preview-noindex");
}

console.log("prerender complete; confirmed origin =", origin || "(none)");
