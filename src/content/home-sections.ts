/**
 * Home page long-form copy.
 *
 * Rendered by the home page component as an ordered list of sections; this
 * module holds text only and never any layout. It must not contain prices:
 * any money amount is injected by the component from the plan contract
 * (see `priceFrom` below), so copy and pricing cannot drift apart.
 */

export type HomeSectionCta = {
  label: string;
  href: string;
  /**
   * When set, the component renders the confirmed plan amount next to the
   * label straight from the pricing contract. Never hard-code the amount here.
   */
  priceFrom?: "proMonthly" | "proYearly";
};

export type HomeSection = {
  /** Stable key used for anchors and React keys. */
  id: string;
  title: string;
  paragraphs: string[];
  /** Short supporting list. Omitted when the section reads better as prose. */
  items?: string[];
  /** Shown where the free allowance runs out, next to the plan entry point. */
  upgradePrompt?: {
    text: string;
    cta: HomeSectionCta;
  };
  cta?: HomeSectionCta;
  secondaryCta?: HomeSectionCta;
};

export const HOME_SECTIONS: HomeSection[] = [
  {
    id: "text-to-handwriting-three-steps",
    title: "Text to handwriting, answered in three steps",
    paragraphs: [
      "The direct answer: converting text to handwriting takes three steps. First, paste your English or Hindi text into the editor at the top of this page. Second, choose a handwriting style and a paper (lined, blank, or grid). Third, check the live preview and export a watermark-free PDF or PNG once it looks right. Everything runs in your browser, so nothing needs to be installed.",
      "This need goes by many names in search: text to handwriting converter, handwriting generator, text to handwriting generator, or simply convert text to handwriting. They all describe the same thing — turning typed words into a full, printable page that looks handwritten. The editor at the top of this page is that tool, and every section below maps to a setting that really exists in it.",
      "One boundary to be clear about: this is a typography tool built on licensed handwriting-style fonts. It does not write content for you, it does not clone anyone's real handwriting, and the exported page shows exactly the words you pasted.",
    ],
    items: [
      "Pasted sentences, punctuation, and paragraph breaks are kept as entered, not rearranged.",
      "English (Latin) and Hindi (Devanagari) can both be entered and rendered, mixed on the same page.",
      "Previews do not consume your export allowance; only real downloads count.",
    ],
  },
  {
    id: "before-after-real-example",
    title: "A real example: the same text before and after conversion",
    paragraphs: [
      "Below is one passage before and after conversion. Input and output are word-for-word identical; only the layout differs. Before conversion — the original notes exactly as you would paste them into the editor — they read:",
      "Revision notes — Chapter 4, Light and Shade: 1. Light travels in straight lines. 2. A shadow forms when an object blocks the light. 3. Shadows are longest at sunrise and sunset. 4. A pinhole camera shows an inverted image.",
      "After conversion — the exported A4 page — the same text is set in a licensed handwriting-style font on lined paper, blue ink, a left margin, and even line spacing. The Revision notes title still stands alone at the top of the page, and each of the four points keeps its own line, exactly as in the original. The PDF version suits printing or sending at A4 size; the PNG version suits documents, slides, and messages. In other words, a handwriting generator changes how the whole page is presented, not any word you wrote — paste a passage of your own real notes into the editor and you will get the same side-by-side result.",
    ],
  },
  {
    id: "full-page-vs-fonts-generators",
    title: "Full-page conversion vs. fonts and single-word generators",
    paragraphs: [
      "Installing a handwriting font in a document program only reshapes those few lines, and a text to handwriting generator that outputs single-word images still cannot give you a printable page. Full-page conversion — what the phrase convert text to handwriting actually asks for — is a layout problem: paper type, margins, line spacing, font size, ink colour, and how text continues onto a second page.",
      "The editor on this page handles all of that in one interface. Switching paper changes the background, not the letterforms; margins and line spacing decide whether a page feels open or crowded; font size adjusts in pixels; and the page-count estimate updates as you type. The page you see in the preview is the page in the exported file. That is the real difference between a full-page text to handwriting converter and a lone font file or single-line generator.",
    ],
  },
  {
    id: "languages-paper-export",
    title: "Supported languages, papers, and export formats",
    paragraphs: [
      "Languages: the editor supports English (Latin) and Hindi (Devanagari) directly. Devanagari needs dedicated glyph shaping, so Hindi styles use their own licensed fonts, selected separately from the Latin set. Both scripts can be mixed on one page and keep the order you pasted. The site interface itself is in English.",
      "Papers: lined paper suits notes, letters, and journals; blank paper suits short lines, messages, and anything you will pin up; grid paper suits checklists, study plans, and diagram-style notes. Paper is A4 (210 × 297 mm), and margins, line spacing, font size, and ink colour are all adjustable before export, with every change reflected in the preview immediately.",
      "Exports: PDF and PNG are both watermark-free on every plan and draw from the same monthly page allowance. PDF fits jobs that need a fixed print size or a file to send to someone else; PNG fits documents, slides, and messages. Previews do not consume the allowance; only generated files count.",
    ],
    items: [
      "English and Hindi mixed on one page under one consistent set of layout rules.",
      "Three A4 papers — lined, blank, and grid — with adjustable margins, line spacing, font size, and ink.",
      "PDF and PNG export in both formats, all watermark-free.",
    ],
  },
  {
    id: "faq-supplement-ai-and-guest-export",
    title: "FAQ supplement: AI use and exporting without an account",
    paragraphs: [
      "Two questions come up more often than any others. Is the handwriting produced by AI? No — every page is rendered with licensed handwriting-style fonts and ordinary page-layout code, so the shapes on the sheet come from typography rather than a generative model, and nothing you paste is rewritten or invented.",
      "Can you export without an account? Yes — paste your text, pick a style and paper, check the live preview, and download your first watermark-free PDF or PNG straight from the browser. Signing in only starts to matter when you want your monthly allowance to follow you across days, or when you need more styles and higher export quality.",
    ],
  },
  {
    id: "back-to-editor-live-preview",
    title: "Back to the editor: open a live preview",
    paragraphs: [
      "Reading about conversion is not the same as running one. The editor sits at the top of this page and is where the page is actually generated: paste your text, choose a handwriting style and paper, watch the live preview, then export PDF or PNG. English and Hindi both work right now, and no account is needed to start.",
      "If your document is already open in another tab, copy it over and paste it in. A first conversion on a passage of your own real notes says more about what text to handwriting does than any sample can.",
    ],
    cta: {
      label: "Back to the editor for a live preview",
      href: "/#editor",
    },
  },
];

/** Free plan export allowance, quoted by the component. Exported for the component. */
export const HOME_FREE_EXPORT_PAGES_PER_MONTH = 8;
