/**
 * Tutorial copy for the /guides/text2handwriting/ guide page.
 * Original text written for this guide only; do not reuse homepage, FAQ, or
 * handwriting-styles paragraphs here. Facts mirror the editor and export code.
 */

export const TEXT2HANDWRITING_PATH = "/guides/text2handwriting/";

/** Existing converter route in this repository (home page editor anchor). */
export const TEXT2HANDWRITING_CONVERTER_HREF = "/#editor";

export type Text2HandwritingSeo = {
  path: string;
  title: string;
  description: string;
  h1: string;
  robots: "index, follow";
  inSitemap: true;
};

export const TEXT2HANDWRITING_SEO: Text2HandwritingSeo = {
  path: TEXT2HANDWRITING_PATH,
  title: "text2handwriting: Turn Typed Text Into Handwriting-Style Pages | Writey",
  description:
    "text2handwriting explained step by step: paste your text, choose a handwriting style and paper, preview the A4 sheet, then export PDF or PNG in the Writey converter.",
  h1: "text2handwriting: turn typed text into handwriting-style pages",
  robots: "index, follow",
  inSitemap: true,
};

export type Text2HandwritingSection = {
  id: string;
  heading: string;
  paragraphs: string[];
};

export type Text2HandwritingStep = {
  id: string;
  step: number;
  title: string;
  summary: string;
  details: string[];
};

export type Text2HandwritingCta = {
  heading: string;
  body: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export const TEXT2HANDWRITING_LEDE =
  "text2handwriting is the compact way people write text to handwriting when they search. This guide explains what that job actually involves and walks through the four steps inside the Writey converter: paste, style, preview, export.";

export const TEXT2HANDWRITING_WHAT_IT_IS: Text2HandwritingSection = {
  id: "what-it-is",
  heading: "What text2handwriting means",
  paragraphs: [
    "A text2handwriting tool takes words you already have on a screen and lays them out on a sheet as though they had been written by hand. You do not upload a sample of your own writing, and nothing is traced from a photograph of a notebook page.",
    "Writey does this with licensed handwriting-style typefaces and page layout. The words stay exactly as you typed them — same spelling, same order, same line breaks you chose — while the strokes, the sheet, and the margins change around them.",
    "You will also see the same idea written as text 2 handwriting or text2 handwriting. All three spellings point at one task: typed input in, handwriting-looking page out.",
    "What it is not: a copy of one specific person's handwriting, and not a generative model that invents sentences for you. The page is typography arranged to look handwritten.",
  ],
};

export const TEXT2HANDWRITING_STEPS: Text2HandwritingStep[] = [
  {
    id: "paste-text",
    step: 1,
    title: "Paste the text you want on the page",
    summary:
      "Open the editor and put your words in the box labelled Your text. You can type there directly or paste from a document, an email, or a notes app.",
    details: [
      "Set the language toggle to English (Latin) or Hindi (हिन्दी) first, so a sensible default style is picked for the script you are writing in.",
      "Keep the paragraph breaks you want. The layout starts a new line where you press Enter and wraps long lines to the width of the sheet.",
      "Watch the character counter as you paste. A short note may fit on one sheet, while a longer passage flows onto extra A4 pages on its own.",
      "Your text is not kept as a document you can reopen later, so hold on to the original somewhere safe before you start.",
    ],
  },
  {
    id: "style-and-paper",
    step: 2,
    title: "Choose a handwriting style and paper",
    summary:
      "Two decisions shape the result: which typeface stands in for the pen, and which sheet it is written on.",
    details: [
      "Handwriting style is a dropdown of licensed faces. Free accounts can use 11 of them; the other 4 are marked Pro and stay locked until you upgrade.",
      "The licence label under the dropdown tells you what the selected face is released under (SIL OFL 1.1 or Apache License 2.0).",
      "Paper is a three-way choice picked from the paper cards: lined for ordinary notes, blank for free-form letters, grid for worked layouts.",
      "Fine-tune the sheet with the left margin slider (10–32 mm), the line spacing slider (26–48 px), and one of three ink colours: blue, black, or navy.",
      "Optional natural variation adds a small tilt, uneven ink pressure, and a slight baseline drift so the lines stop looking machine-perfect. It is a visual setting only.",
    ],
  },
  {
    id: "preview",
    step: 3,
    title: "Preview the sheet before you commit",
    summary:
      "Press Live Preview and the right-hand pane shows your text on an A4 sheet (210 × 297 mm) using the paper, ink, and margins you picked.",
    details: [
      "Check where the page breaks fall, especially when the text runs onto a second or third sheet.",
      "If words sit too close to the edge, widen the left margin; if the lines feel cramped, raise the line spacing and preview again.",
      "The preview toolbar names the current paper and page size, so you always know which sheet you are looking at.",
      "Preview refreshes have a daily cap on both plans. You can keep editing after you reach it and preview again the next day.",
    ],
  },
  {
    id: "export",
    step: 4,
    title: "Export PDF or PNG",
    summary:
      "When the sheet looks right, use Download PDF or Download PNG below the editor. What you previewed is what the file contains.",
    details: [
      "PDF keeps every page of a longer document in a single file, ready to print on A4.",
      "PNG gives you an image instead. One page downloads as a single file; several pages arrive as a zip with one image per page.",
      "Files are produced in your browser and downloaded straight to your device.",
      "Free exports carry a visible Writey watermark and standard resolution; Pro removes the watermark and raises the export quality.",
      "Exports count against a monthly page allowance (8 pages on Free, 150 on Pro), and each plan also limits how many pages one export may contain.",
    ],
  },
];

export const TEXT2HANDWRITING_TIPS: Text2HandwritingSection = {
  id: "tips",
  heading: "Getting a page you like",
  paragraphs: [
    "Match the style to the script. Devanagari text needs a Devanagari-capable face, and the language toggle already chooses a sensible default for you.",
    "Shorter passages read better. A looping face turns a very long paragraph into something hard to scan, so split it before you export.",
    "Print at 100% on A4 so the margins you set on screen land in the same place on paper.",
    "Use the output for your own notes, revision, letters, journals, and classroom examples — not to pass generated pages off as handwritten school work.",
  ],
};

export const TEXT2HANDWRITING_CTA: Text2HandwritingCta = {
  heading: "Try text2handwriting in the converter",
  body:
    "Open the Writey editor, paste a paragraph, and look at the handwriting-style sheet before you download anything.",
  primaryLabel: "Open the converter",
  primaryHref: TEXT2HANDWRITING_CONVERTER_HREF,
  secondaryLabel: "Read acceptable use",
  secondaryHref: "/acceptable-use",
};
