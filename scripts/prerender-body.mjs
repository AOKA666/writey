/**
 * Frozen-copy HTML bodies for prerender. Do not rewrite marketing or legal text.
 */
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { GuideContent } from "../src/components/GuideContent.tsx";
import { HomeHero, HomeSteps, HomeQuestions } from "../src/components/HomeCopy.tsx";
import { OutputComparison } from "../src/components/OutputComparison.tsx";
import { HOME_FAQ } from "../src/content/faq.ts";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";
import { pricingMarkup, pricingOverviewMarkup } from "../shared/pricing-markup.ts";
import { scrubPlaceholderHostUrls } from "../shared/site-origin.ts";
import { HANDWRITING_STYLES } from "../src/content/handwriting.ts";
import { LANDING_PAGES, landingPageByPath } from "../shared/landing-pages.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function faqBlock(items) {
  return items
    .map(
      (item) => `<div class="faq-item">
              <h3 class="q">${esc(item.question)}</h3>
              <p class="muted">${esc(item.answer)}</p>
            </div>`,
    )
    .join("\n            ");
}



function faqCardBlock(items, preWrap = false) {
  const style = preWrap ? ' style="white-space: pre-wrap"' : "";
  return items
    .map(
      (item) => `<div class="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item">
              <h3 class="q">${esc(item.question)}</h3>
              <p class="muted"${style}>${esc(item.answer)}</p>
            </div>`,
    )
    .join("\n            ");
}

const PRICING_FAQ = [
  {
    question: "Is Pro unlimited?",
    answer:
      "No. Pro allows up to 150 export pages per month, and previews have daily caps.",
  },
  {
    question: "Do I need to pay to try Niblume?",
    answer:
      "No. The Free plan is $0, and guest downloads are watermark-free. Monthly limits still apply.",
  },
  {
    question: "Can I buy a Lifetime plan?",
    answer: "No. We do not sell a Lifetime plan.",
  },
];

const faqData = JSON.parse(readFileSync(join(root, "src/content/faq.json"), "utf8"));

const HINDI_FAQ = [
  {
    question: "Can I export Hindi pages without an account?",
    answer:
      "Yes. Guest users can preview and complete a useful Free export online, including Hindi text, and download PDF or PNG within plan limits.",
  },
  {
    question: "Is the whole website in Hindi?",
    answer: "No. The interface is in English. Hindi is supported for input, preview, and export.",
  },
  {
    question: "Is Hindi the main focus of the whole site?",
    answer:
      "No. This page explains one supported language in the same English and Hindi converter.",
  },
];



function siteFooter() {
  const links = [
    ["Pricing", "/pricing"],
    ["FAQ", "/faq"],
    ["Privacy Policy", "/privacy"],
    ["Terms of Use", "/terms"],
    ["Cookie Policy", "/cookie"],
    ["Refund & Cancellation", "/refund"],
    ["Acceptable Use", "/acceptable-use"],
    ["Hindi support", "/hindi"],
    ["Browse all styles", "/handwriting-styles"],
    ["Open the editor", "/#editor"],
  ]
    .map(([label, href]) => `<li><a href="${href}">${label}</a></li>`)
    .join("\n              ");
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
      <div class="site-footer__inner">
        <div class="site-footer__grid">
          <div>
            <p class="headline-md" style="margin: 0">Niblume</p>
            <p class="muted body-sm">text to handwriting converter</p>
            <a class="directory-badge" href="https://askaiforit.com/tools/niblume" target="_blank" rel="noopener noreferrer"><img src="https://askaiforit.com/badges/badge-3.svg" alt="Listed on Ask AI For It" width="150" height="44"></a>
          </div>
          <ul class="footer-links">
              ${links}
          </ul>
        </div>
        <p class="footer-meta">
          Contact: <a href="mailto:support@text2handwriting.site">support@text2handwriting.site</a>
          ·
          Privacy: <a href="mailto:privacy@text2handwriting.site">privacy@text2handwriting.site</a>
          <br />
          © ${year} Niblume.
        </p>
      </div>
    </footer>`;
}

function wrapPage(inner) {
  return `${inner}
      ${siteFooter()}`;
}

function slugifyFactory() {
  const counts = new Map();
  return (text) => {
    const base =
      text
        .toLowerCase()
        .replace(/[`*_]/g, "")
        .replace(/【.*?】/g, "")
        .replace(/\[[^\]]*]/g, "")
        .replace(/[^a-z0-9-]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 80) || "section";
    const n = counts.get(base) ?? 0;
    counts.set(base, n + 1);
    return n === 0 ? base : `${base}-${n + 1}`;
  };
}

function renderLegal(id, h1) {
  const markdown = readFileSync(join(root, "src/content/legal", `${id}.md`), "utf8");
  const slugify = slugifyFactory();
  const renderer = new marked.Renderer();
  renderer.heading = ({ tokens, depth, text }) => {
    const raw = tokens?.map((t) => ("text" in t ? String(t.text) : "")).join("") || text;
    const clean = raw.trim();
    if (depth === 1) return "";
    const hid = slugify(clean);
    return `<h${depth} id="${hid}">${esc(clean)}</h${depth}>`;
  };
  marked.setOptions({ gfm: true, breaks: false });
  const body = scrubPlaceholderHostUrls(marked.parse(markdown, { renderer, async: false }));
  return `<main id="main" class="page-wrap">
        <div class="hero-block">
          <h1 class="display-md">${esc(h1)}</h1>
        </div>
        <div class="legal-layout">
          <article class="legal-body">${body}</article>
        </div>
      </main>`;
}

function landingLinksBlock() {
  const items = LANDING_PAGES.map((page) =>
    `<li><a href="${page.canonicalPath}">${esc(page.keyword)}</a></li>`,
  ).join("");
  return `<section class="section copy-card-section"><h2>Handwriting guides</h2><ul class="list-plain">${items}</ul></section>`;
}

function homeBody(paymentsOpen = false) {
  return `<main id="main" class="page-wrap">
        ${renderToStaticMarkup(createElement(HomeHero))}
        ${renderToStaticMarkup(createElement(HomeSteps))}
        ${renderToStaticMarkup(createElement(OutputComparison))}
        <section class="section home-pricing-section">
          ${pricingOverviewMarkup(true, paymentsOpen, false, false, "guest_free", paymentsOpen ? "waffo" : "none", "h2")}
        </section>
        ${renderToStaticMarkup(createElement(HomeQuestions))}
      </main>`;
}

function hindiBody() {
  return `<main id="main" class="page-wrap">
        <div class="hero-block">
          <h1 class="display-md">Hindi Text to Handwriting Converter</h1>
          <p class="lede">
            Type or paste Hindi in Devanagari, preview a handwriting-style page, and export a watermark-free PDF or PNG. Use the same Niblume editor for English.
          </p>
          <div class="btn-row" style="margin-top: 1rem">
            <a class="btn btn-primary" href="/#editor?lang=hi">Open the editor in Hindi</a>
            <a class="btn btn-secondary" href="/#editor?lang=hi">Download PDF</a>
            <a class="btn btn-secondary" href="/#editor?lang=hi">Download PNG</a>
          </div>
        </div>
        <section class="section copy-card-section">
          <div class="copy-stack-block">
            <h2>Devanagari support</h2>
            <p class="prose-muted">
              Niblume can preview and export Hindi text written in Devanagari. The handwriting style looks handwritten, not like a plain print font dropped onto the page. English remains available in the same editor.
            </p>
            <p class="prose-muted">
              Four self-hosted Devanagari handwriting fonts (Kavya Devanagari, Patra Devanagari, Baithak Cursive, and Mela Script) are licensed under SIL OFL 1.1. Personal handwriting upload and cloning are not supported.
            </p>
          </div>
          <div class="copy-stack-grid">
            <div>
              <h2>Preview Hindi pages</h2>
              <p class="prose-muted">
                Paste or type Hindi in this online editor, choose a handwriting style and paper, and preview the page before you download a PDF or PNG. You can start without an account, within Free limits.
              </p>
            </div>
            <div>
              <h2>Export PDF or PNG</h2>
              <p class="prose-muted">
                When the preview looks right, download a watermark-free PDF or PNG from this online editor, including as a guest. Pro also uses higher export quality.
              </p>
            </div>
          </div>
        </section>
        <section class="section copy-card-section">
          <div class="copy-stack-grid">
            <div>
              <h2>Use the same editor for English</h2>
              <p class="prose-muted">
                You do not need a separate product for English. Switch the language control in the editor to move between English and Hindi.
              </p>
            </div>
            <div>
              <h2>Appropriate uses</h2>
              <p class="prose-muted">
                Use Hindi or English pages for personal notes, revision, letters, journals, accessibility needs, and classroom examples. Do not use exports for academic dishonesty. Read <a href="/acceptable-use">Acceptable Use</a>.
              </p>
            </div>
          </div>
        </section>
        <section class="section copy-card-section">
          <h2>Hindi questions</h2>
          <div class="home-faq-list">
            ${faqCardBlock(HINDI_FAQ)}
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="/#editor?lang=hi">Open the editor in Hindi</a>
            <a class="btn btn-secondary" href="/pricing">See pricing</a>
          </div>
        </section>
      </main>`;
}

function wordToHandwritingBody() {
  return `<main id="main" class="page-wrap">
        <div class="hero-block">
          <h1 class="display-md">Word to Handwriting from Pasted Text</h1>
          <p class="lede">
            Turn the body text of your document into a handwritten paper page: copy the wording, paste it into the editor, choose a handwriting style and paper, preview the page, and export it as PDF or PNG.
          </p>
          <div class="btn-row" style="margin-top: 1rem">
            <a class="btn btn-primary" href="/#editor">Paste your text in the editor</a>
          </div>
        </div>
        <section class="section copy-card-section">
          <div class="copy-stack-block">
            <h2>Copy the text, not the file</h2>
            <p class="prose-muted">
              Niblume does not accept document files. There is no upload input for .docx or any other format: the engine only receives the text you paste. Open your document, select the body text you want on the handwritten page, and copy it — the wording is what carries over, one page at a time. Images, tables, and comments inside the document are not converted, and the editor never writes or rewrites content for you.
            </p>
          </div>
        </section>
        <section class="section copy-card-section">
          <div class="copy-stack-block">
            <h2>Step 1: Copy the body text of your document</h2>
            <p class="prose-muted">
              Select the paragraphs you want on the handwritten page and copy them. Keep the punctuation and paragraph breaks you want to see on the finished sheet — the converter renders the words exactly as you supply them.
            </p>
          </div>
        </section>
        <section class="section copy-card-section">
          <div class="copy-stack-block">
            <h2>Step 2: Paste it into the editor</h2>
            <p class="prose-muted">
              Open the <a href="/#editor">homepage text to handwriting editor</a> and paste the copied text in one go. The editor accepts pasted English and Hindi text, so a document in either language can become a handwritten page without retyping.
            </p>
          </div>
        </section>
        <section class="section copy-card-section">
          <div class="copy-stack-block">
            <h2>Step 3: Choose the handwriting style and paper</h2>
            <p class="prose-muted">
              Pick a handwriting style, then choose lined, blank, or grid paper. Adjust the ink colour, margins, and line spacing until the page looks the way you want; every change is reflected in the live preview.
            </p>
          </div>
        </section>
        <section class="section copy-card-section">
          <div class="copy-stack-block">
            <h2>Step 4: Preview and export PDF or PNG</h2>
            <p class="prose-muted">
              Read the preview to catch missing words or awkward line breaks, then export the finished handwritten page as a PDF for printing and fixed-size documents, or as a PNG for slides, images, and messages.
            </p>
            <div class="btn-row">
              <a class="btn btn-primary" href="/#editor">Paste your text in the editor</a>
            </div>
          </div>
        </section>
        <section class="section copy-card-section">
          <div class="copy-stack-block">
            <h2>Related guides</h2>
            <p class="prose-muted">
              Working from a PDF instead? <a href="/pdf-to-handwriting">Copy PDF text and fix broken lines</a>.
            </p>
          </div>
        </section>
      </main>`;
}

function customHandwritingGeneratorBody() {
  return `<main id="main" class="page-wrap">
        <div class="hero-block">
          <h1 class="display-md">Custom Handwriting Generator</h1>
          <p class="lede">
            A custom handwriting generator lets you decide how the page looks before you export it: pick the handwriting font, set the ink colour, choose lined, blank or grid paper, then download the finished A4 page as a PDF or PNG. The Niblume editor does all of it in your browser, no sign-up needed.
          </p>
          <div class="btn-row" style="margin-top: 1rem">
            <a class="btn btn-primary" href="/#editor">Open the custom handwriting editor</a>
            <a class="btn btn-secondary" href="/">Back to the homepage</a>
          </div>
        </div>
        <section class="section copy-card-section">
          <div class="copy-stack-block">
            <h2>How to pick a handwriting font</h2>
            <p class="prose-muted">
              Direct answer: open the style picker in the editor and choose from 23 licensed handwriting-style fonts. Eleven come with the Free plan, including Latin faces such as Oxford Cursive, Drafting Script, Margin Flower, and Window Light, plus Devanagari faces such as Kavya Devanagari for Hindi text. Pro unlocks twelve more, including journal, cursive, signature, and marker looks. Every face is a licensed font (SIL OFL 1.1 or Apache License 2.0), not a clone of any person’s handwriting. Pick a style and the preview re-renders immediately, so you can compare two or three faces on your own text before committing. The full catalogue with specimens is on the <a href="/handwriting-styles">handwriting styles</a> page.
            </p>
          </div>
        </section>
        <section class="section copy-card-section">
          <div class="copy-stack-block">
            <h2>How to adjust the ink colour</h2>
            <p class="prose-muted">
              The editor offers three ink presets: blue, black, and navy. Blue is the classic handwritten blue, black reads like a fine-liner, and navy is a softer iron-gall tone that suits letters and journal pages. Click a swatch and the text in the live preview recolours instantly; the paper background does not change. Ink colour, font, and paper are independent settings, so you can test any combination — for example navy ink on grid paper — and see the exact result before you export.
            </p>
          </div>
        </section>
        <section class="section copy-card-section">
          <div class="copy-stack-block">
            <h2>How to set the paper style</h2>
            <p class="prose-muted">
              Paper is fixed at A4 (210 × 297 mm) and comes in three styles: lined, blank, and grid. Lined paper suits notes, revision, and diary pages; blank paper suits short messages and things you will pin or post; grid paper suits lists, study plans, and chart-style notes. Changing paper swaps the background only — the words stay exactly as you typed them. You can also adjust the page margins, line spacing, and font size in pixels, and every change is reflected in the preview before you download.
            </p>
          </div>
        </section>
        <section class="section copy-card-section">
          <div class="copy-stack-block">
            <h2>How to export the page as PDF or PNG</h2>
            <p class="prose-muted">From custom settings to a finished file takes four steps:</p>
            <ol class="list-plain">
              <li>Open the editor and paste or type your English or Hindi (Devanagari) text.</li>
              <li>Choose a handwriting font, a paper style (lined, blank, or grid), and an ink colour.</li>
              <li>Check the live preview and fine-tune the margins, line spacing, and font size.</li>
              <li>Choose Download PDF or Download PNG. The file is generated in your browser, watermark-free on every plan, including for guests.</li>
            </ol>
            <p class="prose-muted">
              The preview itself is free and does not count against export limits; only real downloads do. PDF suits printing or sending at A4 size; PNG suits pasting into documents, slides, or messages. Before exporting, read <a href="/acceptable-use">Acceptable Use</a> so the page is used appropriately.
            </p>
          </div>
        </section>
        <section class="section copy-card-section">
          <div class="copy-stack-block">
            <h2>What “custom” includes — and what it does not</h2>
            <p class="prose-muted">
              Custom means you control the typography: font, ink, paper, margins, spacing, and page size. It does not mean the tool writes content for you, clones a real person’s handwriting, or generates AI text — every word on the exported page comes from what you typed. That keeps the output predictable and honest: change the presentation, keep the content.
            </p>
          </div>
        </section>
        <section class="section copy-card-section">
          <div class="copy-card copy-card--sheet copy-card--inset cta-inset">
            <h2>Generate your custom handwriting page</h2>
            <p class="prose-muted">
              Open the editor, pick a font, ink, and paper, and export a watermark-free PDF or PNG in your browser. You can start without an account.
            </p>
            <div class="btn-row">
              <a class="btn btn-primary" href="/#editor">Open the editor</a>
              <a class="btn btn-secondary" href="/">Back to the text to handwriting converter</a>
            </div>
          </div>
        </section>
      </main>`;
}

function handwritingStylesBody() {
  const cards = HANDWRITING_STYLES.map((style) => {
    const hindi = style.script === "devanagari" || style.script === "both";
    const scriptLabel = style.script === "both" ? "Latin + Hindi" : style.script === "devanagari" ? "Hindi" : "Latin";
    const sample = style.script === "devanagari"
      ? "व्यक्तिगत नोट — आशा को एक पत्र लिखो। शाम की सैर के बाद थोड़ी डायरी लिखो।"
      : "Personal notes — write a letter to Asha. Add a short journal after the evening walk.";
    const target = style.plan === "pro" ? "/pricing" : hindi ? "/#editor?lang=hi" : "/#editor";
    const action = style.plan === "pro" ? "Included with Pro" : hindi ? "Open the editor in Hindi" : "Open the editor";
    return `<article class="style-gallery-card${style.plan === "pro" ? " is-pro" : ""}">
      <div class="style-gallery-card__meta">
        <h3 style="font-family:${esc(style.fontFamily)}">${esc(style.name)}</h3>
        <span class="style-gallery-pill${style.plan === "pro" ? " is-pro" : ""}">${style.plan === "pro" ? "Pro" : "Free"}</span>
        <span class="style-gallery-pill is-script">${scriptLabel}</span>
      </div>
      <div class="style-gallery-sheet"><p style="font-family:${esc(style.fontFamily)}">${sample}</p><small>Typographic preview — not a photograph</small></div>
      <p class="style-gallery-licence">${esc(style.licenceLabel)}</p>
      <a class="btn btn-secondary" href="${target}">${action}</a>
    </article>`;
  }).join("\n");

  return `<main id="main" class="page-wrap style-gallery-page">
    <div class="hero-block style-gallery-hero">
      <p class="eyebrow">HANDWRITING STYLE GALLERY</p>
      <h1 class="display-md">Convert text to handwriting and preview 23 styles</h1>
      <p class="lede">Eleven styles come with Free. Pro unlocks twelve more. Compare the same line of text, then open the editor to preview a full page and export PDF or PNG.</p>
      <div class="btn-row"><a class="btn btn-primary" href="/#editor">Open the editor</a><a class="btn btn-secondary" href="/pricing">See pricing</a></div>
    </div>
    <section class="section style-gallery-section" aria-label="Handwriting style previews">
      <div class="style-gallery-grid">${cards}</div>
    </section>
  </main>`;
}

function pricingBody(paymentsOpen) {
  return pricingMarkup(true, paymentsOpen, false, false, "guest_free", paymentsOpen ? "waffo" : "none");
}

function faqBody() {
  const sections = faqData.groups
    .map((group) => {
      return `<section class="section copy-card-section">
            <h2>${esc(group.heading)}</h2>
            <div class="home-faq-list">
            ${faqCardBlock(group.items, true)}
            </div>
          </section>`;
    })
    .join("\n        ");
  return `<main id="main" class="page-wrap">
        <div class="hero-block">
          <h1 class="display-md">Frequently asked questions</h1>
          <p class="lede">
            Short answers about using the converter, export limits, languages, and acceptable use.
          </p>
        </div>
        ${sections}
        ${landingLinksBlock()}
        <section class="section copy-card-section">
          <div class="copy-card copy-card--sheet copy-card--inset cta-inset">
            <div class="btn-row">
              <a class="btn btn-primary" href="/#editor">Open the converter</a>
              <a class="btn btn-secondary" href="/acceptable-use">Read acceptable use</a>
            </div>
          </div>
        </section>
      </main>`;
}

export function pageBody(path, { paymentsOpen = false } = {}) {
  switch (path) {
    case "/":
      return wrapPage(homeBody(paymentsOpen));
    case "/hindi":
      return wrapPage(hindiBody());
    case "/custom-handwriting-generator":
      return wrapPage(customHandwritingGeneratorBody());
    case "/word-to-handwriting":
      return wrapPage(wordToHandwritingBody());
    case "/handwriting-styles":
      return wrapPage(handwritingStylesBody());
    case "/pricing":
      return wrapPage(pricingBody(paymentsOpen));
    case "/faq":
      return wrapPage(faqBody());
    case "/privacy":
      return wrapPage(renderLegal("privacy", "Privacy Policy"));
    case "/terms":
      return wrapPage(renderLegal("terms", "Terms of Use"));
    case "/cookie":
      return wrapPage(renderLegal("cookie", "Cookie Policy"));
    case "/refund":
      return wrapPage(renderLegal("refund", "Refund & Cancellation Policy"));
    case "/acceptable-use":
      return wrapPage(renderLegal("acceptable-use", "Acceptable Use"));
    case "/login":
      return wrapPage(`<main id="main" class="page-wrap">
        <div class="desk-well auth-card">
          <h1 class="display-md">Log in</h1>
          <p class="muted">
            Log in to keep your monthly quota or upgrade to Pro.
          </p>
        </div>
      </main>`);
    case "/register":
      return wrapPage(`<main id="main" class="page-wrap">
        <div class="desk-well auth-card">
          <h1 class="display-md">Create account</h1>
          <p class="muted">
            Create an account to keep quota across days or subscribe to Pro. Guest and signed-in downloads are both watermark-free.
          </p>
        </div>
      </main>`);
    case "/404":
      return wrapPage(`<main id="main" class="page-wrap">
        <div class="not-found">
          <h1 class="display-md">Page not found</h1>
          <p class="lede">
            This page is not available. You can go back to the text to handwriting converter, or open Pricing, FAQ, or Acceptable Use.
          </p>
        </div>
      </main>`);
    default: {
      const landing = landingPageByPath(path);
      return landing ? wrapPage(renderToStaticMarkup(createElement(GuideContent, { page: landing }))) : "";
    }
  }
}

export function faqItemsFor(path) {
  if (path === "/") return HOME_FAQ;
  if (path === "/faq") return faqData.groups.flatMap((g) => g.items);
  if (path === "/hindi") return HINDI_FAQ;
  const landing = landingPageByPath(path);
  if (landing) return landing.faq;
  return undefined;
}
