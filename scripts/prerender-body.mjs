/**
 * Frozen-copy HTML bodies for prerender. Do not rewrite marketing or legal text.
 */
import { readFileSync } from "node:fs";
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

function homeFaqBlock(items) {
  return items
    .map(
      (item) => `<div class="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item">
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

const HOME_FAQ = [
  {
    question: "Do I need an account to convert text to handwriting?",
    answer:
      "No. You can paste text, preview a page, and download a watermark-free PDF or PNG without signing in. Log in only to keep quota across days or subscribe to Pro. Saved export history is not currently provided.",
  },
  {
    question: "Does Niblume use generative AI?",
    answer:
      "No. Niblume is a browser-based typography tool. It uses licensed handwriting-style fonts and page-layout controls to render the text you enter. It does not call a generative AI model, write content for you, or clone a person’s handwriting.",
  },
  {
    question: "Can I convert Hindi text as well as English?",
    answer:
      "Yes. The editor supports English and Hindi (Devanagari) for preview and PDF or PNG export.",
  },
  {
    question: "What file formats can I download?",
    answer:
      "You can download watermark-free PDF or PNG on Free and Pro, including as a guest. Pro adds higher export quality.",
  },
  {
    question: "Is it okay to submit these pages as handwritten school work?",
    answer:
      "No, not if that would break your school or college rules. Niblume is for personal notes, revision, letters, journals, accessibility needs, and teacher or classroom examples. See Acceptable Use.",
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

/** Context links to all nine shared landing pages; used by home, faq, and hindi bodies. */
function landingLinksBlock(indent) {
  const pad = indent || "";
  const items = LANDING_PAGES.map(
    (page) =>
      `${pad}  <li><a href="${page.canonicalPath}">${esc(page.keyword)}</a> — ${esc(page.intentSummary)}</li>`,
  ).join("\n");
  return `${pad}<section class="section copy-card-section">
${pad}  <h2>Other names for this converter</h2>
${pad}  <p class="prose-muted">
${pad}    This converter is also described under several common search names. Each guide below explains one of those names and links back to the homepage editor.
${pad}  </p>
${pad}  <ul class="list-plain">
${items}
${pad}  </ul>
${pad}</section>`;
}

/** Frozen-copy body for the nine shared handwriting search landing pages. */
function landingBody(page) {
  const sections = page.sections
    .map(
      (section) => `<section class="section copy-card-section">
          <div class="copy-stack-block">
            <h2>${esc(section.heading)}</h2>
            <p class="prose-muted">${esc(section.body)}</p>
          </div>
        </section>`,
    )
    .join("\n        ");
  return `<main id="main" class="page-wrap">
        <div class="hero-block">
          <h1 class="display-md">${esc(page.h1)}</h1>
          <p class="lede">
            ${esc(page.intro)}
          </p>
          <div class="btn-row" style="margin-top: 1rem">
            <a class="btn btn-primary" href="/#editor">${esc(page.cta.label)}</a>
          </div>
        </div>
        ${sections}
        <section class="section copy-card-section">
          <h2>Frequently asked questions</h2>
          <div class="home-faq-list">
            ${faqCardBlock(page.faq)}
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="/#editor">${esc(page.cta.label)}</a>
          </div>
        </section>
        <section class="section copy-card-section">
          <div class="copy-card copy-card--sheet copy-card--inset cta-inset">
            <h2>${esc(page.cta.heading)}</h2>
            <p class="prose-muted">${esc(page.cta.body)}</p>
            <div class="btn-row">
              <a class="btn btn-primary" href="/#editor">${esc(page.cta.label)}</a>
            </div>
          </div>
        </section>
      </main>`;
}

function homeBody(paymentsOpen = false) {
  return `<main id="main" class="page-wrap">
        <div class="hero-block">
          <p class="hero-eyebrow">Bilingual English &amp; Hindi</p>
          <h1 class="display-md">Text to Handwriting Converter</h1>
          <p class="lede">
            This converter turns typed or pasted text into handwriting-style pages. Choose a style and paper, preview the page, and export a PDF or PNG. English and Hindi are both supported.
          </p>
        </div>
        <section class="section output-comparison" id="output-comparison">
          <h2>The preview is what you export</h2>
          <p class="compare-caption">These panels use the same typographic layout. The exported PDF or PNG follows the preview you see. This is a handwriting-style page, not a photograph of someone’s handwriting.</p>
          <div class="compare-pair" role="img" aria-label="Side-by-side typographic mock: the on-screen preview and the exported PDF page use the same handwriting-style layout.">
            <span class="sr-only">Side-by-side typographic mock: the on-screen preview and the exported PDF page use the same handwriting-style layout.</span>
            <p class="compare-eyebrow">Comparison 01: Preview Fidelity</p>
            <div class="compare-row">
              <figure class="compare-card">
                <figcaption class="compare-label">On-screen preview</figcaption>
                <article class="compare-sheet is-lined">
                  <div class="compare-hand-latin">Personal notes — 13 November<br><br>- Pack a letter to Asha<br>- Revision points on light and shade<br>- A short journal after the evening walk</div>
                  <div class="compare-sheet-footer">Niblume Preview Mode</div>
                </article>
              </figure>
              <figure class="compare-card">
                <figcaption class="compare-label">Exported PDF page</figcaption>
                <article class="compare-sheet is-lined">
                  <div class="compare-hand-latin">Personal notes — 13 November<br><br>- Pack a letter to Asha<br>- Revision points on light and shade<br>- A short journal after the evening walk</div>
                  <div class="compare-sheet-footer">Niblume Page 1 (Exported PDF)</div>
                </article>
              </figure>
            </div>
          </div>
          <div class="compare-pair" role="img" aria-label="Side-by-side typographic mock: the same note in a print font and as a handwriting-style page.">
            <span class="sr-only">Side-by-side typographic mock: the same note in a print font and as a handwriting-style page.</span>
            <p class="compare-eyebrow">Comparison 02: Layout vs Generic Fonts</p>
            <div class="compare-row">
              <figure class="compare-card">
                <figcaption class="compare-label">Print-font page</figcaption>
                <article class="compare-sheet is-print">
                  <div class="compare-print-latin">Personal notes — 13 November<br><br>- Pack a letter to Asha<br>- Revision points on light and shade<br>- A short journal after the evening walk</div>
                </article>
              </figure>
              <figure class="compare-card">
                <figcaption class="compare-label">Handwriting-style page</figcaption>
                <article class="compare-sheet is-lined">
                  <div class="compare-hand-latin">Personal notes — 13 November<br><br>- Pack a letter to Asha<br>- Revision points on light and shade<br>- A short journal after the evening walk</div>
                </article>
              </figure>
            </div>
            <p class="compare-caption compare-caption--after">The same text, set first in a print font and then as a handwriting-style page with paper, margins, and a handwriting font.</p>
          </div>
        </section>
        <section class="section copy-card-section">
          <h2>Preview before you download</h2>
          <div class="copy-cards">
            <div class="copy-card copy-card--sheet">
              <p class="prose-muted">
                You do not have to guess how the page will look. Paste your text, choose a style and paper, and preview the handwriting-style page in your browser. English and Hindi both preview in the same editor. You can start without creating an account.
              </p>
            </div>
            <div class="copy-card copy-card--sheet">
              <p class="prose-muted">
                The preview shows your chosen handwriting style, paper, margins, line spacing, and ink colour before you download. When the page looks right, export a watermark-free PDF or PNG, even as a guest.
              </p>
            </div>
          </div>
        </section>
        <section class="section copy-card-section">
          <h2>Typed notes should not have to stay in a print font</h2>
          <div class="copy-cards">
            <div class="copy-card copy-card--paper">
              <p class="prose-muted">
                Typing is fast. Handwriting a full page is slow. A decorative font in a document is not the same as a page with lined, blank, or grid paper, margins, and a handwriting-style layout.
              </p>
            </div>
            <div class="copy-card copy-card--paper">
              <p class="prose-muted">
                If you need a page for personal notes, revision, a letter, a journal, or a classroom example — in English or Hindi — you should be able to preview it and export PDF or PNG without setting up an account first.
              </p>
            </div>
          </div>
        </section>
        <section class="section copy-card-section">
          <h2>How Niblume turns text into handwriting</h2>
          <div class="copy-cards">
            <div class="copy-card copy-card--sheet">
              <p class="prose-muted">
                Niblume is a browser-based typography tool. You type or paste text, choose a licensed handwriting-style font and paper, preview the page, and export PDF or PNG.
              </p>
            </div>
            <div class="copy-card copy-card--sheet">
              <p class="prose-muted">
                The output is typographic, not AI-generated and not a scan of anyone’s real handwriting. Niblume does not write content for you or clone your handwriting, and you do not upload a handwriting sample. Niblume is not an official school, board, or government service.
              </p>
            </div>
          </div>
        </section>
        <section class="section copy-card-section">
          <h2>How it works</h2>
          <div class="how-grid">
            <article class="copy-card copy-card--sheet copy-card--inset copy-card--pad-6">
              <h3>1. Paste or type your text</h3>
              <p class="muted">Add English or Hindi text in the editor. You can switch language without leaving the page.</p>
            </article>
            <article class="copy-card copy-card--sheet copy-card--inset copy-card--pad-6">
              <h3>2. Choose a style and paper</h3>
              <p class="muted">Pick a handwriting style and lined, blank, or grid paper. Adjust margins, line spacing, and ink colour if you need to.</p>
            </article>
            <article class="copy-card copy-card--sheet copy-card--inset copy-card--pad-6">
              <h3>3. Preview and export</h3>
              <p class="muted">Check the page in the preview, then download PDF or PNG from this online editor. The first useful export can be done without an account, within Free limits.</p>
            </article>
          </div>
        </section>
        <section class="section copy-card-section">
          <div class="copy-stack-grid">
            <div>
              <h2>Choose a handwriting style</h2>
              <p class="prose-muted">
                Free includes 11 basic styles, including usable Latin and Devanagari handwriting styles. Pro unlocks all 23 licensed styles (the 11 Free styles plus 12 Pro styles), including natural journal, cursive, signature, and marker looks. Niblume does not clone your own handwriting.
              </p>
            </div>
            <div id="hindi-support">
              <h2>English and Hindi</h2>
              <p class="prose-muted">
                The interface is in English. The editor can preview and export both English and Hindi (Devanagari). Hindi is a first-class input and rendering capability, not a leftover print font. For a focused walkthrough, see the <a href="/hindi">Hindi support page</a>.
              </p>
            </div>
          </div>
        </section>
        <section class="section copy-card-section">
          <div class="copy-stack-block">
            <h2>Download PDF or PNG</h2>
            <p class="prose-muted">
              Both Free and Pro can export watermark-free PDF and PNG files from this online editor, including for guests. Pro adds higher export quality.
            </p>
          </div>
          <div class="uses-grid">
            <div class="copy-card copy-card--sheet copy-card--inset copy-card--pad-8">
              <h2>Appropriate uses</h2>
              <p class="prose-muted">Niblume is designed for:</p>
              <ul class="list-plain">
                <li>Personal notes and organisation</li>
                <li>Revision materials for your own learning</li>
                <li>Letters and journals</li>
                <li>Accessibility needs, when writing at length is difficult and you still want a handwritten look</li>
                <li>Teacher or classroom examples, where that is allowed</li>
              </ul>
              <p class="prose-muted">These are the uses we show on the site. Read Acceptable Use before you export.</p>
            </div>
            <div class="copy-card copy-card--paper copy-card--inset copy-card--pad-8">
              <h2>What Niblume does not do</h2>
              <ul class="list-plain">
                <li>We do not build or sell features whose purpose is to evade teachers, OCR, or detection tools.</li>
                <li>We do not offer a Lifetime plan.</li>
                <li>We do not promise unlimited pages or unlimited previews. Every plan has caps.</li>
                <li>Maths, tables, and languages beyond Hindi are not included. Niblume does not clone your handwriting.</li>
              </ul>
            </div>
          </div>
        </section>
        <section class="section home-pricing-section">
          ${pricingOverviewMarkup(true, paymentsOpen, false, false, "guest_free", paymentsOpen ? "waffo" : "none", "h2")}
        </section>
        ${landingLinksBlock("        ")}
        <section class="section copy-card-section">
          <h2>Frequently asked questions</h2>
          <div class="home-faq-list">
            ${homeFaqBlock(HOME_FAQ)}
          </div>
          <p>
            More answers are on the <a href="/faq">FAQ page</a>.
          </p>
        </section>
        <section class="section copy-card-section">
          <div class="copy-card copy-card--sheet copy-card--inset cta-inset">
            <h2>Convert your text now</h2>
            <p class="prose-muted">
              Open the text to handwriting converter, paste your text, and preview a handwriting-style page. You can start without an account.
            </p>
            <div class="btn-row">
              <a class="btn btn-primary" href="/#editor">Start converting</a>
              <a class="btn btn-secondary" href="/pricing">See pricing</a>
            </div>
          </div>
        </section>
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
        ${landingLinksBlock("        ")}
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
              If your text starts inside a PDF, the <a href="/pdf-to-handwriting">pdf to handwriting</a> guide explains how to extract it first and paste it afterwards. The <a href="/text-to-handwritten">text to handwritten</a> guide covers making existing typed copy look handwritten in more detail. Both link back to the <a href="/#editor">homepage editor</a>, where the conversion itself happens.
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
        ${landingLinksBlock("        ")}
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
      return landing ? wrapPage(landingBody(landing)) : "";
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
