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
    title: "Text to handwriting: the three-step answer",
    paragraphs: [
      "Direct answer: turning text into handwriting takes three steps. Step one, paste your English or Hindi text into the editor at the top of this page. Step two, choose a handwriting style and a paper type (lined, blank, or grid). Step three, check the live preview and export a watermark-free PDF or PNG once it looks right. The whole thing runs free online in your browser, with no registration and nothing to install.",
      "This kind of tool goes by many names in search: text to handwriting converter, handwriting generator, text to handwriting generator, or simply convert text to handwriting. They all mean the same thing — turning typed input into a full, printable page that looks handwritten. The editor at the top of this page is that tool, and every section below explains a setting that really exists in it.",
      "One boundary to be clear about: this is a typesetting tool built on licensed handwriting-style fonts. It does not write content for you and it does not clone anyone’s real handwriting. The words you paste are exactly the words that appear on the page.",
    ],
    items: [
      "Pasted sentences, punctuation, and paragraph breaks are kept exactly as written and never shuffled.",
      "English (Latin) and Hindi (Devanagari) can both be entered and rendered, and mixed on the same page.",
      "Previews do not use your export allowance; only real downloads are counted.",
    ],
  },
  {
    id: "before-after-real-example",
    title: "English notes example: the same text before and after conversion",
    paragraphs: [
      "Below is the same passage before and after conversion. Input and output match word for word; only the layout differs. Before conversion — that is, the original text you paste into the editor — the notes read like this:",
      "Revision notes — Chapter 4, Light and Shade: 1. Light travels in straight lines. 2. A shadow forms when an object blocks the light. 3. Shadows are longest at sunrise and sunset. 4. A pinhole camera shows an inverted image.",
      "After conversion — the exported A4 page: the same text is set in a licensed handwriting-style font on lined paper, in blue ink, with a margin on the left and even line spacing. The Revision notes heading still stands alone at the top of the page, each of the four points keeps its own line, and the paragraphing is identical to the original. The PDF version suits printing or sending at A4 size; the PNG version suits pasting into documents, slides, or messages. In other words, the handwriting generator changes how the whole page is presented, not anything you wrote — paste a passage of your own real notes into the editor and you will get the same side-by-side result.",
    ],
  },
  {
    id: "full-page-vs-fonts-generators",
    title: "Full-page conversion versus fonts and single-line generators",
    paragraphs: [
      "Installing a handwriting font in a document app changes only the shape of those few lines, and a text to handwriting generator that outputs single-word images still cannot give you a printable page. Full-page conversion — the result people actually mean by convert text to handwriting — is a layout problem: paper type, margins, line spacing, font size, ink colour, and how the text flows onto the next page when it runs long.",
      "The editor on this page handles all of that in one interface. Changing the paper swaps the background only, never the words; margins and line spacing decide whether a page feels open or cramped; font size adjusts by the pixel; and the page estimate updates as you type. The page you see in the preview is the page in the exported file. That is the real difference between a full-page text to handwriting converter and a single font file or a single-line generator.",
    ],
  },
  {
    id: "languages-paper-export",
    title: "Supported languages, paper, and export formats",
    paragraphs: [
      "Languages: the editor supports English (Latin) and Hindi (Devanagari) directly. Devanagari needs dedicated glyph shaping, so the Hindi styles use their own licensed fonts, selected separately from the Latin faces; both scripts can be mixed on one page and keep the order you pasted. The site interface itself is in English.",
      "Paper: lined paper suits notes, letters, and journals; blank paper suits short sentences, messages, and things you will pin up; grid paper suits lists, study plans, and chart-style notes. Paper is A4 (210 × 297 mm), and margins, line spacing, font size, and ink colour can all be adjusted before export, with every change reflected in the preview immediately.",
      "Export: PDF and PNG are both watermark-free on every plan and draw down the same monthly page allowance. PDF suits printing or sharing at a fixed size; PNG suits pasting into documents, slides, or messages. Previews do not consume the allowance; only generated files are counted.",
    ],
    items: [
      "English and Hindi mixed on one page, with consistent layout rules for both.",
      "Three A4 paper types — lined, blank, and grid — with adjustable margins, line spacing, font size, and ink colour.",
      "Export in both PDF and PNG formats, watermark-free.",
    ],
  },
  {
    id: "faq-supplement-ai-and-guest-export",
    title: "Also worth knowing: is it AI-generated, and can you export without an account?",
    paragraphs: [
      "Is it AI-generated? No. This text to handwriting converter uses licensed handwriting-style fonts and page-layout logic. It calls no generative AI model, does not write content for you, and does not clone anyone’s real handwriting. Every word on the page comes from the text you paste — which is also why it suits classroom examples, notes, and letters.",
      "Can you export without an account? Yes. No registration or sign-in is needed: paste your text, choose a style and paper, check the live preview, and download a watermark-free PDF or PNG straight from your browser. An account matters only when you want to keep your monthly allowance across days, or when you need more styles and higher export quality. The full FAQ is further down this page, ready to read.",
    ],
  },
  {
    id: "back-to-editor-live-preview",
    title: "Back to the editor: open a live preview",
    paragraphs: [
      "Reading about it is not the same as converting once. The editor sits at the top of this page — that is where pages are actually generated. Paste your text, choose a handwriting style and paper, watch the live preview, then export a PDF or PNG. English and Hindi both work right now, and you do not need to create an account first.",
      "If your document is already open in another tab, copy it across and paste. A first conversion with a passage of your own real notes says more about text to handwriting than any example here.",
    ],
    cta: {
      label: "Back to the editor and start a live preview",
      href: "/#editor",
    },
  },
  {
    id: "what-is-text-to-handwriting-30s",
    title: "What is text to handwriting? The 30-second answer",
    paragraphs: [
      "The 30-second answer: text to handwriting (convert text to handwriting) takes what you have typed on a computer or phone and turns it into a page that looks handwritten. Paste English or Hindi text into the editor on this site, choose a handwriting style and paper (lined, blank, or grid), and the full-page preview appears in your browser immediately — then export a watermark-free PDF or PNG without signing up. Nothing to install, nothing to upload; it all happens in your browser.",
      "It solves a layout problem: paper, margins, line spacing, font size, and ink colour are yours to decide, while the text itself is kept exactly as written — what you paste is what appears. That is also what separates a text to handwriting converter from simply changing the font: you get a full page you can print and send, not a few lines in a different shape.",
    ],
  },
  {
    id: "handwriting-generator-same-thing",
    title: "Is a handwriting generator the same thing?",
    paragraphs: [
      "Yes — the same thing. Handwriting generator is just another name for this kind of tool, and it points to the same result as text to handwriting converter: typed input becomes a full page of handwriting-style output. Different name, same process — paste text, choose a handwriting style and paper, preview in the browser, and export a watermark-free PDF or PNG without signing up.",
      "What needs separating are other tools that share the name: some handwriting generators output only a one-line or single-word image and cannot give you a page with paper and pagination; others require registration, add watermarks, or limit export formats. The editor on this site is the full-page version: A4 paper, adjustable margins and line spacing, English and Hindi (Devanagari) input, with preview and export completed in the browser — no account needed first.",
    ],
    secondaryCta: {
      label: "Read the handwriting converter walkthrough",
      href: "/handwriting-converter",
    },
  },
  {
    id: "handwriting-generator-typed-text",
    title: "Handwriting Generator for Typed Text",
    paragraphs: [
      "A handwriting generator should do more than swap a document font. Niblume places your typed or pasted English or Hindi text on lined, blank, or grid paper, lets you adjust the page, and shows a preview before you export PDF or PNG.",
    ],
  },
  {
    id: "build-a-page-not-just-a-word-sample",
    title: "Build a page, not just a word sample",
    paragraphs: [
      "Choose a licensed handwriting style, paper type, margins, line spacing, and blue, black, or navy ink. The browser preview shows how those choices work together across the page.",
    ],
  },
  {
    id: "review-the-result-before-export",
    title: "Review the result before export",
    paragraphs: [
      "Edit the source text whenever a line break or page layout needs attention. Once the preview looks right, download PDF or PNG within the limits of your plan.",
    ],
  },
  {
    id: "designed-for-appropriate-everyday-uses",
    title: "Designed for appropriate everyday uses",
    paragraphs: [
      "Create personal notes, letters, journal pages, revision materials, accessibility-friendly pages, or classroom examples. Do not use generated pages to break academic or institutional rules.",
      "Open the homepage text to handwriting tool, paste your text, choose a style and paper, and preview the page before downloading it.",
    ],
    cta: {
      label: "Open the handwriting generator",
      href: "/#editor",
    },
  },
  {
    id: "custom-handwriting-generator",
    title: "Custom Handwriting Generator",
    paragraphs: [
      "A custom handwriting generator lets you decide how the page looks before you export it: pick the handwriting font, set the ink colour, choose lined, blank or grid paper, then download the finished A4 page as a PDF or PNG. The Niblume editor does all of it in your browser, no sign-up needed.",
    ],
  },
  {
    id: "how-to-pick-a-handwriting-font",
    title: "How to pick a handwriting font",
    paragraphs: [
      "Direct answer: open the style picker in the editor and choose from 23 licensed handwriting-style fonts. Eleven come with the Free plan, including Latin faces such as Oxford Cursive, Drafting Script, Margin Flower, and Window Light, plus Devanagari faces such as Kavya Devanagari for Hindi text. Pro unlocks twelve more, including journal, cursive, signature, and marker looks. Every face is a licensed font (SIL OFL 1.1 or Apache License 2.0), not a clone of any person’s handwriting. Pick a style and the preview re-renders immediately, so you can compare two or three faces on your own text before committing. The full catalogue with specimens is on the handwriting styles page.",
    ],
  },
  {
    id: "how-to-adjust-the-ink-colour",
    title: "How to adjust the ink colour",
    paragraphs: [
      "The editor offers three ink presets: blue, black, and navy. Blue is the classic handwritten blue, black reads like a fine-liner, and navy is a softer iron-gall tone that suits letters and journal pages. Click a swatch and the text in the live preview recolours instantly; the paper background does not change. Ink colour, font, and paper are independent settings, so you can test any combination — for example navy ink on grid paper — and see the exact result before you export.",
    ],
  },
  {
    id: "how-to-set-the-paper-style",
    title: "How to set the paper style",
    paragraphs: [
      "Paper is fixed at A4 (210 × 297 mm) and comes in three styles: lined, blank, and grid. Lined paper suits notes, revision, and diary pages; blank paper suits short messages and things you will pin or post; grid paper suits lists, study plans, and chart-style notes. Changing paper swaps the background only — the words stay exactly as you typed them. You can also adjust the page margins, line spacing, and font size in pixels, and every change is reflected in the preview before you download.",
    ],
  },
  {
    id: "how-to-export-the-page-as-pdf-or-png",
    title: "How to export the page as PDF or PNG",
    paragraphs: [
      "From custom settings to a finished file takes four steps:",
      "The preview itself is free and does not count against export limits; only real downloads do. PDF suits printing or sending at A4 size; PNG suits pasting into documents, slides, or messages. Before exporting, read Acceptable Use so the page is used appropriately.",
    ],
    items: [
      "Step 1: Open the editor and paste or type your English or Hindi (Devanagari) text.",
      "Step 2: Choose a handwriting font, a paper style (lined, blank, or grid), and an ink colour.",
      "Step 3: Check the live preview and fine-tune the margins, line spacing, and font size.",
      "Step 4: Choose Download PDF or Download PNG. The file is generated in your browser, watermark-free on every plan, including for guests.",
    ],
  },
  {
    id: "what-custom-includes",
    title: "What “custom” includes — and what it does not",
    paragraphs: [
      "Custom means you control the typography: font, ink, paper, margins, spacing, and page size. It does not mean the tool writes content for you, clones a real person’s handwriting, or generates AI text — every word on the exported page comes from what you typed. That keeps the output predictable and honest: change the presentation, keep the content.",
      "Open the editor, pick a font, ink, and paper, and export a watermark-free PDF or PNG in your browser. You can start without an account.",
    ],
    cta: {
      label: "Open the editor",
      href: "/#editor",
    },
  },
  {
    id: "diary-before-after-example",
    title: "Real example: a typed diary entry becomes a handwriting page",
    paragraphs: [
      "Here a real typed diary entry is shown before and after. Before conversion — the original text as pasted into the editor — it reads, word for word:",
      "Sunday, 14 December. Woke up late and made tea. The balcony plants needed water, so I did that first. Read two chapters, then walked to the market for tomatoes and coriander. In the evening, called Amma and talked for an hour. Slept early.",
      "After conversion, the same text is set in a handwriting-style font on lined A4 paper, in blue ink, with margins and line spacing at their default presets. The date line still stands alone at the top of the page, each sentence keeps its own line, and the paragraphing matches the original. The PDF version suits printing or filing at A4; the PNG version suits pasting into documents or sending in a message. Neither version carries a watermark, and the text matches your input word for word — the real result of convert text to handwriting: the layout changes, the content does not.",
    ],
  },
  {
    id: "redo-example-in-editor",
    title: "Redo this example in the editor (same presets)",
    paragraphs: [
      "You can redo the diary entry above in the editor on this site with the same presets: choose lined A4 paper, blue ink, default margins and line spacing, and any handwriting style you like. Work through the four steps and you will have a handwriting page laid out exactly like the example:",
    ],
    items: [
      "Step 1: paste your English or Hindi text into the editor — the diary text above can be copied and used as is.",
      "Step 2: choose a handwriting style and paper (lined, blank, or grid), and fine-tune margins, line spacing, font size, and ink if you need to.",
      "Step 3: check the live preview in your browser and confirm the page looks right before exporting.",
      "Step 4: export a watermark-free PDF or PNG without signing up — the download completes without creating an account.",
    ],
    cta: {
      label: "Open the editor and redo this diary entry",
      href: "/#editor",
    },
  },
];

/** Free plan export allowance, quoted by the component. Exported for the component. */
export const HOME_FREE_EXPORT_PAGES_PER_MONTH = 8;
