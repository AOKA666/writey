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
    title: "Text to handwriting in three steps",
    paragraphs: [
      "The direct answer: turning text into handwriting takes three steps. First, paste your English or Hindi text into the editor at the top of this page. Second, choose a handwriting style and a paper (lined, blank, or grid). Third, check the live preview and export a watermark-free PDF or PNG once it looks right. Everything happens in your browser, so there is nothing to install.",
      "People search for this in many ways: text to handwriting converter, handwriting generator, text to handwriting generator, or simply convert text to handwriting. They all describe the same thing — producing a printable, full-page document that looks handwritten from typed input. The editor at the top of this page is the tool that does it, and every section below explains a setting that actually exists in that editor.",
      "It is also worth being clear about the limits: this is a typesetting tool that uses licensed handwriting-style fonts. It does not write content for you, it does not clone anyone's real handwriting, and the words on the page are exactly the words you pasted.",
    ],
    items: [
      "Sentences, punctuation, and line breaks are preserved exactly as pasted, never scrambled.",
      "English (Latin) and Hindi (Devanagari) can both be typed and rendered, even mixed on the same page.",
      "Previews do not use your export quota; only real downloads count.",
    ],
  },
  {
    id: "before-after-real-example",
    title: "A real example: the same text before and after conversion",
    paragraphs: [
      "Below is the same passage before and after conversion. Input and output match word for word; only the layout changes. Before conversion — that is, the original text as pasted into the editor — the notes look like this:",
      "Revision notes — Chapter 4, Light and Shade: 1. Light travels in straight lines. 2. A shadow forms when an object blocks the light. 3. Shadows are longest at sunrise and sunset. 4. A pinhole camera shows an inverted image.",
      "After conversion — that is, on the exported A4 page — the same text is written in a licensed handwriting-style font on lined paper, with blue ink, a left margin, and even line spacing. The Revision notes heading still stands alone at the top and each of the four points sits on its own line, with paragraph breaks identical to the original. The PDF suits printing at A4 or sending to someone; the PNG suits dropping into documents, slides, or messages. In other words, the handwriting generator changes how the whole page is presented, not a single word you wrote — paste a passage of your own real notes into the editor and you will get the same side-by-side result.",
    ],
  },
  {
    id: "full-page-vs-fonts-generators",
    title: "Full-page conversion versus fonts and single-word generators",
    paragraphs: [
      "Installing a handwriting font in a document app changes the shape of a few lines of text; a text to handwriting generator that only outputs pictures of single words cannot give you a printable page either. Full-page conversion — the result people actually mean by convert text to handwriting — solves a layout problem: paper type, margins, line spacing, font size, ink colour, and how the text flows onto a second page when it runs long.",
      "The editor on this page puts all of that in one interface. Changing paper swaps the background without touching your words; margins and line spacing decide whether a page feels relaxed or cramped; font size can be fine-tuned in pixels; the page count updates as you type. The page you see in the preview is the page in the exported file. That is the real difference between a full-page text to handwriting converter and a single font file or a one-line generator.",
    ],
  },
  {
    id: "languages-paper-export",
    title: "Supported languages, paper, and export formats",
    paragraphs: [
      "Languages: the editor supports English (Latin) and Hindi (Devanagari) directly. Devanagari needs dedicated glyph shaping, so Hindi styles use their own licensed fonts, selected separately from the Latin ones; both scripts can be mixed on the same page in the order you pasted them. The site interface itself is in English.",
      "Paper: lined paper suits notes, letters, and journals; blank paper suits short lines, messages, and things you pin up; grid paper suits checklists, study plans, and diagram-style notes. Paper is A4 (210 × 297 mm), and margins, line spacing, font size, and ink colour can all be adjusted before export, reflected instantly in the preview.",
      "Export: PDF and PNG are both watermark-free on every plan and draw down the same monthly page allowance. PDF fits fixed-size printing or sending to others; PNG fits documents, slides, or messages. Previews do not use your allowance; only generating a file counts.",
    ],
    items: [
      "English and Hindi mixed on one page under consistent layout rules.",
      "Three A4 papers — lined, blank, and grid — with adjustable margins, line spacing, font size, and ink colour.",
      "PDF and PNG export, both watermark-free.",
    ],
  },
  {
    id: "faq-supplement-ai-and-guest-export",
    title: "FAQ supplement: is it AI, and can guests export?",
    paragraphs: [
      "Is it AI-generated? No. This text to handwriting converter uses licensed handwriting-style fonts and page layout logic. It does not call any generative AI model, does not write content for you, and does not clone anyone's real handwriting. Every word on the page comes from the text you pasted — which is also why it works well for classroom examples, notes, and letters.",
      "Can you export without an account? Yes. No sign-up or login is required: paste your text, pick a style and paper, check the live preview, then download a watermark-free PDF or PNG straight from your browser. An account only becomes useful if you want to keep your monthly allowance across days, or need more styles and higher export quality. The complete FAQ is further down this page and open to everyone.",
    ],
  },
  {
    id: "back-to-editor-live-preview",
    title: "Back to the editor: open a live preview",
    paragraphs: [
      "Reading about it is slower than trying it once. The editor sits at the top of this page — it is where the page is actually generated. Paste your text, choose a handwriting style and paper, watch the live preview, then export a PDF or PNG. English and Hindi both work right now, and you do not need an account first.",
      "If you already have a document open in another tab, copy it across and paste it in. A first conversion using your own real notes says more about what text to handwriting can do than any sample could.",
    ],
    cta: {
      label: "Back to the editor — open the live preview",
      href: "/#editor",
    },
  },
];

/** Free plan export allowance, quoted by the component. Exported for the component. */
export const HOME_FREE_EXPORT_PAGES_PER_MONTH = 8;
