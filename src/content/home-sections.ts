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
    id: "what-is-a-text-to-handwriting-converter",
    title: "What is a text to handwriting converter?",
    paragraphs: [
      "A text to handwriting converter turns typed words into a realistic-looking handwritten page without asking you to scan a sample or redraw every line. Paste your text, select a handwriting-style face, and the converter lays your words out as a finished sheet you can preview before downloading.",
      "The result can be a full handwriting-style page for notes, a letter, or a journal entry, or a short word sample such as a heading or label. You can place it on lined, blank, or grid paper, so the background can match a notebook, loose sheet, or squared study page.",
      "When the preview is ready, choose PDF for a printable file with a predictable page size, or PNG for an image to place in a document, presentation, or message. You can use the converter for free without registering: open the editor, paste or type your words, choose a style and paper, preview the page, and select the export format you need.",
    ],
    cta: {
      label: "Open the editor",
      href: "/#editor",
    },
  },
  {
    id: "from-document-to-page",
    title: "From an existing document to a handwritten page",
    paragraphs: [
      "Most people do not start from an empty page. You already have a paragraph in a document, a note on your phone, or a message you want to keep — and you want it to look written out by hand on paper. That is the whole job here: convert text to handwriting without retyping a single word.",
      "Paste the text into the editor at the top of this page, choose a handwriting style, and pick your paper. The same words come back as a page you can read at a glance. You are not uploading a sample of your own handwriting and you are not asking anything to invent new sentences: the wording stays yours.",
    ],
    items: [
      "Your sentences and punctuation stay exactly as you pasted them.",
      "Short headings still look like headings on the page.",
      "The paragraph breaks you typed are kept, so a long note does not collapse into one block.",
    ],
  },
  {
    id: "preview-then-export",
    title: "Preview first, then export",
    paragraphs: [
      "Every change is visible before you commit to a file. The preview shows the same page you will download, so a margin that crowds the edge or a style that reads too neatly for the occasion is obvious straight away. Adjust, look, adjust again — that loop is the point of a text to handwriting converter, rather than a single blind export button.",
      "Because the whole loop runs in the browser, you can convert text to handwriting online without installing anything and without creating an account first. A preview never uses up your export pages; only the pages you actually download are counted, and only when the file is created.",
    ],
  },
  {
    id: "paper-margins-line-spacing",
    title: "Choosing paper, margins, and line spacing",
    paragraphs: [
      "Paper sets the background, not the words. Lined paper suits notes and letters, blank paper suits short messages and captions, and grid paper suits lists, diagrams, and anything you would normally sketch on squared paper. Whichever you choose, the text keeps the same style.",
      "Margins and line spacing decide whether a page looks comfortable or cramped. Wide margins feel like a letter; narrow margins fit more on the sheet. Loose line spacing leaves room for annotations beside the text, while tight spacing fits a longer passage on one page. Change one setting at a time and check the preview before you export — it is far quicker than exporting twice.",
    ],
    items: [
      "Lined paper for revision notes, letters, and journal pages.",
      "Blank paper for short messages and anything pinned up or framed.",
      "Grid paper for lists, checklists, and study plans.",
      "Ink colour changes the pen, not the style — blue, black, or navy.",
    ],
  },
  {
    id: "english-and-hindi",
    title: "Mixing English and Hindi on the same page",
    paragraphs: [
      "English and Hindi (Devanagari) are both first-class inputs here, not a fallback font bolted on afterwards. Devanagari needs shaping that a Latin-only face cannot do, so Devanagari styles are picked from their own licensed faces and the Latin styles keep their own letterforms.",
      "A page can hold both languages. Paste the English paragraphs, then the Hindi ones — the editor keeps the order and applies the right face to each script, with a style that covers both scripts available when you want one consistent hand across the page. The interface itself is in English, and the language switch sits in the same editor, so you do not lose your text when you change it.",
    ],
  },
  {
    id: "export-formats-and-page-count",
    title: "Export formats and how pages are counted",
    paragraphs: [
      "PDF is the safer choice when the page has to print at a predictable size or be sent to someone else; PNG suits pasting into a document, a slide, or a message. Both formats are watermark-free on every plan, and both draw from the same monthly allowance.",
      "That allowance counts exported pages, not documents. A five-page export spends five pages, whatever format you choose, and previewing costs nothing. The Free plan includes 8 export pages per month, which covers a few short documents; longer or more frequent exports are what the paid plan is for. There is no unlimited tier, and we would rather say so than let you discover it mid-export.",
    ],
    upgradePrompt: {
      text: "When this month’s Free export pages are used up, the editor says so before you start another export instead of failing silently. That is the moment to look at the paid plan: it raises the monthly page limit and unlocks the full style catalogue. The amount is shown from the current plan contract on the pricing page, never copied into this copy.",
      cta: {
        label: "See the Pro plan",
        href: "/pricing",
        priceFrom: "proMonthly",
      },
    },
  },
  {
    id: "when-not-to-use",
    title: "When Niblume is not the right fit",
    paragraphs: [
      "This is a typography tool. It sets your own words in a licensed handwriting-style face on paper you choose. It is not a scan of anyone’s real handwriting, it does not clone your handwriting, and it does not write on your behalf. Knowing where it stops saves you an export you would have to throw away.",
    ],
    items: [
      "Not for passing work off as handwritten when the rules of a course, exam, or workplace forbid it.",
      "Not for defeating handwriting detection, plagiarism checks, or OCR — we do not build those features.",
      "Not for maths notation, tables, or scripts beyond English and Hindi.",
      "Not for storing your text: the source is not kept after an export, so keep your own copy.",
    ],
  },
  {
    id: "back-to-the-tool",
    title: "Back to the tool",
    paragraphs: [
      "Reading is not converting. The editor is at the top of this page, and it is the only place the page is actually made: paste your text, choose a style and paper, check the preview, then export PDF or PNG.",
      "If you already have a document open in another tab, this is a copy and a paste away. Start with the Free plan to see how the page looks, and open the plan page only when you need more export pages or the Pro styles.",
    ],
    cta: {
      label: "Back to the editor and start converting",
      href: "/#editor",
    },
    secondaryCta: {
      label: "Compare plans",
      href: "/pricing",
    },
  },
];

/** Free plan export allowance, quoted in copy above. Exported for the component. */
export const HOME_FREE_EXPORT_PAGES_PER_MONTH = 8;
