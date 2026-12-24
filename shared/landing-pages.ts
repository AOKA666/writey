/**
 * Shared content contract for indexable handwriting search landing pages.
 * Keep this module free of browser-only APIs so the frontend, prerender, and
 * Worker can consume the same slugs, canonical paths, and page copy.
 */

export const LANDING_PAGE_KEYWORDS = [
  "handwriting font generator",
  "handwriting AI",
  "text to handwritten",
  "handwriting typing",
  "text to handwriting generator",
  "handwriting converter",
  "free handwriting generator",
  "fake handwriting generator",
  "pdf to handwriting",
] as const;

export type LandingPageKeyword = (typeof LANDING_PAGE_KEYWORDS)[number];

export type LandingPageIntent =
  | "generate-handwriting-pages"
  | "compare-handwriting-fonts"
  | "understand-ai-handwriting"
  | "make-text-look-handwritten"
  | "type-with-handwriting-preview"
  | "generate-pages-from-text"
  | "convert-and-export-text"
  | "try-free-handwriting-output"
  | "simulate-handwriting-safely"
  | "extract-pdf-text-to-handwrite";

export type LandingPageFaq = {
  question: string;
  answer: string;
};

export type LandingPageSection = {
  heading: string;
  body: string;
};

export type LandingPageCta = {
  heading: string;
  body: string;
  label: string;
  href: "/#editor";
};

export type LandingPageDefinition = {
  keyword: LandingPageKeyword;
  slug: string;
  canonicalPath: `/${string}`;
  intent: LandingPageIntent;
  intentSummary: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: readonly LandingPageSection[];
  cta: LandingPageCta;
  faq: readonly LandingPageFaq[];
};

export const LANDING_PAGES = [
  {
    keyword: "handwriting font generator",
    slug: "handwriting-font-generator",
    canonicalPath: "/handwriting-font-generator",
    intent: "compare-handwriting-fonts",
    intentSummary: "Apply and compare licensed handwriting-style fonts without claiming to create or download a new font file.",
    title: "Handwriting Font Generator and Style Preview | Niblume",
    description:
      "Try a handwriting font generator for English and Hindi text. Compare licensed writing styles on paper, adjust the layout, and export the selected look as PDF or PNG.",
    h1: "Handwriting Font Generator and Preview",
    intro:
      "Use this handwriting font generator when you want to see typed text in different handwritten-looking styles. Niblume lets you compare licensed font choices in a page preview, rather than showing only a decorative one-line sample.",
    sections: [
      {
        heading: "Compare styles in context",
        body: "A font can look different in a sentence than it does in an alphabet specimen. Paste your own text and inspect spacing, line length, ink colour, and paper together before choosing a style.",
      },
      {
        heading: "Use licensed Latin and Devanagari options",
        body: "The catalogue includes handwriting-style choices for English and usable Devanagari options for Hindi. Availability depends on the selected language and plan.",
      },
      {
        heading: "Export pages, not a custom font file",
        body: "Niblume applies existing licensed styles to your content and exports the rendered page as PDF or PNG. It does not build a new TTF or OTF font from your handwriting.",
      },
    ],
    cta: {
      heading: "Preview your text in a handwriting font",
      body: "Open the homepage editor, add your text, and switch between handwriting styles while viewing the result on your chosen paper.",
      label: "Try handwriting fonts in the editor",
      href: "/#editor",
    },
    faq: [
      {
        question: "Can I download a font from this handwriting font generator?",
        answer: "No. Niblume renders your text with licensed handwriting-style fonts and lets you download the finished page as PDF or PNG; it does not provide font files.",
      },
      {
        question: "Can I turn my own handwriting into a font?",
        answer: "No. Personal handwriting upload, cloning, and custom font creation are not supported.",
      },
      {
        question: "Are there handwriting fonts for Hindi?",
        answer: "Yes. The editor includes usable Devanagari handwriting styles for Hindi input as well as Latin styles for English, with the available choices shown in the editor.",
      },
    ],
  },
  {
    keyword: "handwriting AI",
    slug: "handwriting-ai",
    canonicalPath: "/handwriting-ai",
    intent: "understand-ai-handwriting",
    intentSummary: "Answer AI-oriented searches honestly and provide a typography-based route from typed text to handwriting-style output.",
    title: "Handwriting AI: Turn Text into Handwritten-Style Pages | Niblume",
    description:
      "Looking for handwriting AI? Niblume converts typed English or Hindi into handwriting-style pages using licensed fonts, with preview and PDF or PNG export.",
    h1: "Handwriting AI for Text-to-Page Conversion",
    intro:
      "People searching for handwriting AI often want a fast way to make typed words look handwritten. Niblume serves that practical goal with typography and page layout: it applies licensed handwriting-style fonts, not a generative model that imitates a real person.",
    sections: [
      {
        heading: "What AI means in this search",
        body: "The useful task is converting text into a handwritten-looking page. Niblume automates style, paper, spacing, margins, ink, preview, and export while clearly describing the output as typographic.",
      },
      {
        heading: "No identity or handwriting cloning",
        body: "You do not upload a sample, train a model, or reproduce another person’s writing identity. Each result uses a selectable licensed handwriting-style font.",
      },
      {
        heading: "Keep control of the final page",
        body: "Type or paste the exact wording, inspect the browser preview, revise the layout, and choose PDF or PNG only after the page looks suitable for your legitimate use.",
      },
    ],
    cta: {
      heading: "Try the text-to-handwriting workflow",
      body: "Use Niblume’s homepage tool to convert typed English or Hindi into a handwriting-style preview without uploading anyone’s handwriting.",
      label: "Open the handwriting editor",
      href: "/#editor",
    },
    faq: [
      {
        question: "Is Niblume a generative handwriting AI model?",
        answer: "No. Niblume is a typography and page-layout tool. It uses licensed handwriting-style fonts rather than a generative model that writes like a person.",
      },
      {
        question: "Can handwriting AI reproduce someone else’s handwriting?",
        answer: "Niblume cannot. It does not accept handwriting samples, identify a writer, or clone an individual handwriting style.",
      },
      {
        question: "What can I download after converting the text?",
        answer: "After reviewing the page preview, you can export PDF or PNG within the applicable Free or Pro plan limits.",
      },
    ],
  },
  {
    keyword: "text to handwritten",
    slug: "text-to-handwritten",
    canonicalPath: "/text-to-handwritten",
    intent: "make-text-look-handwritten",
    intentSummary: "Make existing typed copy look handwritten while preserving the wording and allowing page-level review.",
    title: "Text to Handwritten Pages Online | Niblume",
    description:
      "Change text to handwritten-looking pages online. Paste English or Hindi, select a writing style and paper, preview every line, then download PDF or PNG.",
    h1: "Turn Text into Handwritten-Style Pages",
    intro:
      "If you need to change text to handwritten-looking output, paste the finished wording into Niblume instead of retyping it by hand. The editor keeps your text editable while applying a handwriting style and arranging it on a printable page.",
    sections: [
      {
        heading: "Bring text you already have",
        body: "Move a note, letter, journal entry, or classroom example from a plain text source into the editor. English and Hindi in Devanagari can be previewed in the same tool.",
      },
      {
        heading: "Shape the handwritten presentation",
        body: "Select lined, blank, or grid paper, then tune margins, line spacing, ink colour, and optional visual variation. These controls change presentation without rewriting your source.",
      },
      {
        heading: "Check words and page breaks",
        body: "Read the preview to catch source-text mistakes and awkward line breaks. The result is a handwriting-style rendering, not proof that a person wrote the page by hand.",
      },
    ],
    cta: {
      heading: "Make your text look handwritten",
      body: "Open the homepage converter, paste the text you want to keep, and preview it as a handwriting-style page before export.",
      label: "Convert text in the homepage tool",
      href: "/#editor",
    },
    faq: [
      {
        question: "How do I change text to handwritten online?",
        answer: "Paste the text into Niblume, choose a handwriting style and paper, review the page preview, and download the result as PDF or PNG.",
      },
      {
        question: "Will converting text change my wording?",
        answer: "No. Niblume renders the text you provide. You remain in control of edits, spelling, punctuation, and line breaks before export.",
      },
      {
        question: "Is the output actually written by hand?",
        answer: "No. It is a typographic page made with a licensed handwriting-style font, so it should be described as handwritten-looking or handwriting-style output.",
      },
    ],
  },
  {
    keyword: "handwriting typing",
    slug: "handwriting-typing",
    canonicalPath: "/handwriting-typing",
    intent: "type-with-handwriting-preview",
    intentSummary: "Provide a typing-first experience where edits appear in a handwriting-style page preview.",
    title: "Handwriting Typing Tool with Live Page Preview | Niblume",
    description:
      "Use a handwriting typing tool to enter English or Hindi and preview it on a handwriting-style page. Edit quickly, choose paper and ink, then export PDF or PNG.",
    h1: "Handwriting Typing with Page Preview",
    intro:
      "Handwriting typing combines the speed of a keyboard with the visual character of handwritten notes. Enter or paste text in Niblume, keep editing from the keyboard, and refresh the page preview until the spacing and style look right.",
    sections: [
      {
        heading: "Type first and style second",
        body: "Focus on the words in the input area, then choose how they appear. You can correct a sentence without erasing a rendered page or starting the layout again.",
      },
      {
        heading: "Preview a complete writing surface",
        body: "See text on lined, blank, or grid paper with your chosen margins, line spacing, ink, and handwriting style. This gives more context than typing into a decorative text box.",
      },
      {
        heading: "Move from keyboard to file",
        body: "When the page is ready, export PDF for a document workflow or PNG for an image workflow. Free and Pro limits and watermark rules apply.",
      },
    ],
    cta: {
      heading: "Start handwriting typing",
      body: "Open the homepage editor and type directly into the text field to build a handwriting-style page you can preview as you revise it.",
      label: "Start typing in the editor",
      href: "/#editor",
    },
    faq: [
      {
        question: "What is handwriting typing?",
        answer: "It is a keyboard-based workflow that renders typed text with a handwriting-style font on a page preview. It does not require drawing letters with a mouse or stylus.",
      },
      {
        question: "Can I paste text instead of typing every word?",
        answer: "Yes. The same editor accepts pasted text, so you can begin with existing copy and continue editing it before preview and export.",
      },
      {
        question: "Does handwriting typing work with Hindi?",
        answer: "Yes. Niblume supports English and Hindi in Devanagari for input, handwriting-style preview, and PDF or PNG export.",
      },
    ],
  },
  {
    keyword: "text to handwriting generator",
    slug: "text-to-handwriting-generator",
    canonicalPath: "/text-to-handwriting-generator",
    intent: "generate-pages-from-text",
    intentSummary: "Generate configurable, exportable handwriting-style pages directly from supplied text.",
    title: "Text to Handwriting Generator Online | Niblume",
    description:
      "Generate handwriting-style pages from typed text online. Add English or Hindi, configure style, paper and spacing, preview the layout, and export PDF or PNG.",
    h1: "Text to Handwriting Generator",
    intro:
      "This text to handwriting generator takes the words you supply and turns them into a configurable handwriting-style page. It is built for people who want control over paper, spacing, ink, preview, and file format—not an unexplained one-click image.",
    sections: [
      {
        heading: "Start with editable source text",
        body: "Paste a short note or type a longer passage in English or Hindi. Your source remains editable, making it easy to fix wording before generating another preview.",
      },
      {
        heading: "Generate a layout around the text",
        body: "Pair a handwriting style with lined, blank, or grid paper and adjust page details. The generator lays out the content so you can evaluate lines and page breaks.",
      },
      {
        heading: "Choose the useful output format",
        body: "Download PDF when you need document pages or PNG when you need an image. Preview first so you do not have to export repeatedly just to inspect the result.",
      },
    ],
    cta: {
      heading: "Generate handwriting from your text",
      body: "Go to Niblume’s homepage text to handwriting tool, enter your content, configure the page, and create a preview for PDF or PNG export.",
      label: "Use the text to handwriting generator",
      href: "/#editor",
    },
    faq: [
      {
        question: "What does a text to handwriting generator produce?",
        answer: "Niblume produces a previewable handwriting-style page from your text and can export that page as PDF or PNG.",
      },
      {
        question: "Can I adjust the generated page?",
        answer: "Yes. You can change the handwriting style, paper, margins, line spacing, ink colour, and supported appearance settings before export.",
      },
      {
        question: "Do I need an account to generate my first page?",
        answer: "No. You can start in the homepage editor and complete a useful Free preview and export without signing in, subject to Free plan limits.",
      },
    ],
  },
  {
    keyword: "handwriting converter",
    slug: "handwriting-converter",
    canonicalPath: "/handwriting-converter",
    intent: "convert-and-export-text",
    intentSummary: "Convert typed text into a reviewed handwriting-style document with explicit input and output formats.",
    title: "Handwriting Converter for Typed Text | Niblume",
    description:
      "Convert typed English or Hindi into handwriting-style pages. Review the conversion in your browser, adjust paper and ink, and save the result as PDF or PNG.",
    h1: "Handwriting Converter for English and Hindi Text",
    intro:
      "Niblume is a handwriting converter for typed text: paste English or Hindi into the homepage editor, choose a handwriting style, paper, and ink colour, review the page preview, then export PDF or PNG. The conversion runs on text you supply — no handwriting sample upload — and each section below explains one real step of that workflow.",
    sections: [
      {
        heading: "Handwriting converter editor",
        body: "Direct answer: the Niblume handwriting converter is the homepage editor. Paste your text into the editor, choose a handwriting style, a paper type, and an ink colour, check the full-page preview, then export PDF or PNG. Every step runs in your browser — nothing to install and no handwriting sample to upload.",
      },
      {
        heading: "What it converts: typed English or Hindi text",
        body: "The input is typed or pasted text in English (Latin) or Hindi (Devanagari). The converter keeps every word, punctuation mark, and paragraph break exactly as written and re-renders it with a licensed handwriting-style font on a configurable page. It does not rewrite, translate, or summarize your content — the conversion changes the presentation, never the wording.",
      },
      {
        heading: "Four steps: paste, choose, preview, export",
        body: "Four steps take the page from pasted text to a finished file: (1) paste or type your English or Hindi text in the editor; (2) choose a handwriting style, paper, and ink; (3) review the live preview and fine-tune margins and line spacing; (4) choose Download PDF for a document workflow or Download PNG for an image. The file is generated in your browser, and previewing does not count as exporting.",
      },
      {
        heading: "Real example: assignment paragraph, before and after",
        body: "Before conversion, a pasted study paragraph reads as plain text: ‘The water cycle has four main stages. Evaporation turns liquid water into vapour. Condensation builds clouds. Precipitation returns the water as rain or snow, and collection completes the cycle.’ After conversion, the same sentences appear on lined A4 paper in a handwriting-style font, blue ink, with a left margin and even line spacing — word for word the same, only the layout differs. Paste the paragraph into the editor to reproduce this result with your own text, and review Acceptable Use before sharing any exported page.",
      },
      {
        heading: "Paper, ink and margin controls",
        body: "Choose lined, blank, or grid A4 paper; pick blue, black, or navy ink; and adjust margins, line spacing, and font size. Paper and ink changes affect only the presentation, and the preview re-renders immediately so you can compare combinations — for example navy ink on grid paper — before you export anything.",
      },
      {
        heading: "Honest limits: photos and scanned handwriting are not input",
        body: "The converter accepts typed text only. Photographs of handwritten pages, scans, and image files are not valid input, and there is no OCR that reads them. Niblume also does not clone a person’s handwriting or turn a sample into a font. What you get is typographic: licensed handwriting-style fonts applied to the text you provide, described exactly as that.",
      },
      {
        heading: "Converter FAQ",
        body: "The answers below cover what the converter accepts, whether the downloaded output stays editable, and how preview and export work. They describe the tool as it exists today, without feature claims the editor does not support.",
      },
    ],
    cta: {
      heading: "Convert your typed text",
      body: "Open the homepage handwriting converter editor, paste English or Hindi text, choose a style, paper, and ink, and review the page before downloading PDF or PNG.",
      label: "Open the handwriting converter",
      href: "/#editor",
    },
    faq: [
      {
        question: "What does the handwriting converter accept?",
        answer: "Typed or pasted English and Hindi text. It does not convert photographs, scanned handwriting, tables, or handwriting samples, and it does not clone anyone’s handwriting.",
      },
      {
        question: "Is the converted output an editable document?",
        answer: "Your source text stays editable inside the Niblume editor. The downloaded file is PDF or PNG — a finished page, not a word-processing document or a font file.",
      },
      {
        question: "Can I check the page before downloading?",
        answer: "Yes. The browser preview shows the converted page with your chosen style, paper, and ink, so you can review wording and layout before exporting PDF or PNG.",
      },
    ],
  },
  {
    keyword: "free handwriting generator",
    slug: "free-handwriting-generator",
    canonicalPath: "/free-handwriting-generator",
    intent: "try-free-handwriting-output",
    intentSummary: "Explain the useful no-cost workflow and its limits without implying unlimited exports or hidden capabilities.",
    title: "Free Handwriting Generator to Try Online | Niblume",
    description:
      "Try a free handwriting generator without an account. Preview English or Hindi on handwriting-style paper and export PDF or PNG within clearly stated Free plan limits.",
    h1: "Free Handwriting Generator Online",
    intro:
      "Niblume’s free handwriting generator lets you create a useful handwriting-style preview and export without signing in. The Free plan is $0 and includes basic styles, PDF and PNG, with monthly page limits and watermark-free downloads.",
    sections: [
      {
        heading: "Begin without creating an account",
        body: "Open the editor, paste or type English or Hindi, and preview the page as a guest. An account is not required for the first useful Free workflow.",
      },
      {
        heading: "Use the core page controls for free",
        body: "Choose from available basic handwriting styles, select paper and ink, and adjust layout settings before export. The editor shows the result rather than locking preview behind registration.",
      },
      {
        heading: "Know the Free limits before downloading",
        body: "Free exports are watermark-free and are subject to monthly, daily, and per-job caps. Free does not mean unlimited, and current limits are shown on the Pricing and FAQ pages.",
      },
    ],
    cta: {
      heading: "Try the generator for free",
      body: "Use the homepage text to handwriting tool now to create a preview and complete a Free PDF or PNG export within the published limits.",
      label: "Start free in the editor",
      href: "/#editor",
    },
    faq: [
      {
        question: "Is the handwriting generator really free to try?",
        answer: "Yes. The Free plan supports a useful preview and PDF or PNG export, subject to the current page and job limits shown in the editor. Free does not mean unlimited use.",
      },
      {
        question: "Does free use require an account?",
        answer: "No. You can open the homepage handwriting editor and start the core workflow as a guest. An account is needed for subscriptions and to keep quota across days.",
      },
      {
        question: "Can this realistic handwriting generator clone my own or someone else’s handwriting?",
        answer: "No. It selects licensed handwriting-style fonts and applies them to typed text. It does not upload a sample, create a custom font, or reproduce an individual’s handwriting.",
      },
      {
        question: "Can the AI handwriting generator create the note content?",
        answer: "No. Paste or type all content yourself. The generator changes presentation and page layout; it does not write, translate, or rewrite your words.",
      },
      {
        question: "Which file formats can I export?",
        answer: "After checking the live preview, you can download the page as PDF or PNG. The available export quota and any Free-plan conditions are shown before you download.",
      },
    ],
  },
  {
    keyword: "fake handwriting generator",
    slug: "fake-handwriting-generator",
    canonicalPath: "/fake-handwriting-generator",
    intent: "simulate-handwriting-safely",
    intentSummary: "Create clearly simulated handwriting-style visuals for legitimate uses without impersonation, evasion, or claims of human authorship.",
    title: "Fake Handwriting Generator for Safe Visual Mockups | Niblume",
    description:
      "Create simulated handwriting-style pages for notes, letters, journals, and mockups. Preview typed text and export PDF or PNG without cloning a real person’s writing.",
    h1: "Fake Handwriting Generator for Simulated Pages",
    intro:
      "A fake handwriting generator creates the visual appearance of handwriting from typed text; it does not prove that a person wrote the page. Niblume supports transparent, legitimate uses such as mockups, personal notes, letters, journals, accessibility needs, and classroom examples.",
    sections: [
      {
        heading: "Simulate a style, not a person",
        body: "Niblume uses licensed handwriting-style fonts and does not clone signatures or individual handwriting. No handwriting sample is uploaded, matched, or imitated.",
      },
      {
        heading: "Make the intended presentation clear",
        body: "Choose paper, spacing, margins, and ink to create a visual mockup or handwriting-style page. Describe the result accurately when sharing it rather than claiming it was physically handwritten.",
      },
      {
        heading: "Do not use simulated writing to deceive",
        body: "Do not impersonate someone, forge a signature, evade detection, or submit generated pages as your own handwriting when rules require original handwritten work. Review Acceptable Use before export.",
      },
    ],
    cta: {
      heading: "Create a simulated handwriting page",
      body: "Open Niblume’s homepage tool to style your own text for a legitimate visual use, preview the result, and export it without cloning anyone’s handwriting.",
      label: "Create a handwriting-style mockup",
      href: "/#editor",
    },
    faq: [
      {
        question: "What does fake handwriting mean here?",
        answer: "It means typed text rendered with a handwriting-style font. The output is simulated typography, not a scan or proof of human handwriting.",
      },
      {
        question: "Can I fake another person’s handwriting or signature?",
        answer: "No. Niblume does not clone personal handwriting or signatures and must not be used for impersonation, forgery, or deceptive authorship claims.",
      },
      {
        question: "What are appropriate uses for simulated handwriting?",
        answer: "Examples include personal notes, letters, journals, visual mockups, accessibility needs, revision materials, and permitted teacher or classroom examples.",
      },
    ],
  },
  {
    keyword: "pdf to handwriting",
    slug: "pdf-to-handwriting",
    canonicalPath: "/pdf-to-handwriting",
    intent: "extract-pdf-text-to-handwrite",
    intentSummary: "Turn lecture or note text taken out of a PDF into a handwriting-style page by pasting the text; no PDF upload is accepted.",
    title: "PDF to Handwriting: Convert Extracted Text | Niblume",
    description:
      "Turn PDF lecture and note text into handwriting-style pages: extract the text, paste it into the editor, preview, and export PDF or PNG. No PDF upload required.",
    h1: "PDF to Handwriting from Pasted Text",
    intro:
      "Niblume does not accept PDF uploads. The workflow is paste-first: open the PDF, copy the lecture or note text you need, and paste that text into the editor, which renders it as a handwriting-style page you can preview and export as PDF or PNG.",
    sections: [
      {
        heading: "Step 1: Extract the text from the PDF",
        body: "Open the PDF in any reader, select the lecture or note text, and copy it. Most readers also offer a plain-text export. The goal is the wording only: images, tables, and scanned handwriting are not converted.",
      },
      {
        heading: "Step 2: Paste the whole page of text into the editor",
        body: "Open the homepage editor and paste the copied text in one go. The editor accepts typed or pasted English and Hindi text; there is no file input and nothing to upload.",
      },
      {
        heading: "Step 3: Choose the handwriting style and paper",
        body: "Pick a handwriting style and lined, blank, or grid paper, then adjust margins, line spacing, and ink colour until the page preview looks right.",
      },
      {
        heading: "Step 4: Preview and export the handwriting page",
        body: "Read the preview to catch missing words or awkward line breaks, then export the page as PDF or PNG within the Free or Pro plan limits.",
      },
    ],
    cta: {
      heading: "Convert your PDF text to handwriting",
      body: "Paste the text you extracted into the homepage editor and preview it as a handwriting-style page before export.",
      label: "Paste your text in the editor",
      href: "/#editor",
    },
    faq: [
      {
        question: "Can I upload a PDF to Niblume?",
        answer: "No. Niblume accepts pasted or typed text only. Extract the text from your PDF first, then paste it into the editor.",
      },
      {
        question: "How do I get the text out of a PDF?",
        answer: "Open the PDF in a reader, select the text on the page, copy it, and paste it into the editor. Scanned pages without selectable text must be transcribed manually.",
      },
      {
        question: "What can I export after converting?",
        answer: "After reviewing the preview, you can download the handwriting-style page as PDF or PNG within the applicable plan limits.",
      },
    ],
  },
] as const satisfies readonly LandingPageDefinition[];

export type LandingPage = (typeof LANDING_PAGES)[number];
export type LandingPageSlug = LandingPage["slug"];
export type LandingPageCanonicalPath = LandingPage["canonicalPath"];

export const LANDING_PAGE_PATHS: readonly LandingPageCanonicalPath[] = LANDING_PAGES.map(
  (page) => page.canonicalPath,
);

export function landingPageBySlug(slug: string): LandingPage | undefined {
  return LANDING_PAGES.find((page) => page.slug === slug);
}

export function landingPageByPath(path: string): LandingPage | undefined {
  return LANDING_PAGES.find((page) => page.canonicalPath === path);
}
