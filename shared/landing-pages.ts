export const MERGED_HOME_PATHS = [
  "/text-to-handwritten",
  "/handwriting-typing",
  "/text-to-handwriting-generator",
  "/handwriting-converter",
];

export type LandingPageFaq = {
  question: string;
  answer: string;
};

export type LandingPageSection = {
  heading: string;
  body: string;
};

export type LandingPageCta = {
  label: string;
  href: "/#editor";
};

export type LandingPageDefinition = {
  keyword: string;
  slug: string;
  canonicalPath: `/${string}`;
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
    title: "Handwriting Font Generator: Compare Letter Shapes | Niblume",
    description: "Compare handwriting fonts with a short sample that tests similar letters, numbers and punctuation before you print.",
    h1: "Handwriting Font Generator",
    intro: "Try this line in two styles: “Meet Jill at 11:15 in Room 101.” It tests narrow letters and numbers that can look alike in cursive.",
    sections: [
      {
        heading: "Compare the shapes",
        body: "Can you tell the capital I in “I’m” from a lowercase l and the number 1? For timetables and addresses, choose the style that makes the difference obvious."
      },
      {
        heading: "Check a full paragraph",
        body: "Keep the paper and font size fixed while you switch styles. Look for tails on g and y that touch the line below. Increase line spacing if they overlap."
      }
    ],
    cta: {
      label: "Try a sample in the editor",
      href: "/#editor"
    },
    faq: [
      {
        question: "Can I download a font file?",
        answer: "No. You can export your finished page as PDF or PNG, not install a new font on your device."
      },
      {
        question: "Which style works for Hindi?",
        answer: "Choose a Devanagari style and test a phrase such as “हिंदी की किताब”. Check the marks above and below the letters."
      }
    ]
  },
  {
    keyword: "handwriting AI",
    slug: "handwriting-ai",
    canonicalPath: "/handwriting-ai",
    title: "Handwriting AI vs. Fonts: Which Do You Need? | Niblume",
    description: "Learn when to use handwriting fonts, handwriting recognition or a custom style, and what Niblume does with your text.",
    h1: "Handwriting AI or a handwriting font?",
    intro: "Choose based on what you have and what you want back. A typed letter, a photo of notes and a sample of your own writing need different tools. For a typed page, try our text to handwriting converter.",
    sections: [
      {
        heading: "Typed words to a printable page",
        body: "Niblume lays out your words with licensed fonts. It keeps the wording you supply, so you can proofread the same letter in several styles without generating a new draft."
      },
      {
        heading: "A photo of notes to editable text",
        body: "For this direction, start with handwriting recognition (OCR). Check names and numbers against the photo before you reuse the text."
      }
    ],
    cta: {
      label: "Use a preset font",
      href: "/#editor"
    },
    faq: [
      {
        question: "Can Niblume learn my handwriting?",
        answer: "No. It cannot train on a sample or reproduce a signature. Pick a preset style instead."
      },
      {
        question: "Why do repeated letters look similar?",
        answer: "A font draws letters from a fixed set of shapes. Changing ink or paper affects the page, not the underlying alphabet."
      }
    ]
  },
  {
    keyword: "free handwriting generator",
    slug: "free-handwriting-generator",
    canonicalPath: "/free-handwriting-generator",
    title: "Free Handwriting Generator: 8 Pages a Month | Niblume",
    description: "Make watermark-free notes without signing in. See the free styles, monthly page allowance and how to plan a multi-page download.",
    h1: "Free Handwriting Generator",
    intro: "Start without an account. Free includes 11 handwriting styles and up to 8 watermark-free pages per calendar month.",
    sections: [
      {
        heading: "Count pages, not files",
        body: "A three-page PDF uses three pages of your allowance. If you started with eight, you have five left for the rest of the month."
      },
      {
        heading: "Check the last page first",
        body: "A single line on an extra sheet still counts as a page. Remove stray blank lines or adjust the spacing before exporting. Keep the text large enough to read."
      }
    ],
    cta: {
      label: "Start for free",
      href: "/#editor"
    },
    faq: [
      {
        question: "Does a preview use an export page?",
        answer: "No. Previews have a separate daily limit. Check the page count in the preview before you download."
      },
      {
        question: "What can I download for free?",
        answer: "Standard-quality PDF and PNG files. Choose PDF to keep several pages together or PNG to share an individual page."
      }
    ]
  },
  {
    keyword: "fake handwriting generator",
    slug: "fake-handwriting-generator",
    canonicalPath: "/fake-handwriting-generator",
    title: "Fake Handwriting Generator for Props and Mockups | Niblume",
    description: "Create fictional journal entries and handwritten props. Learn how to choose paper, test readability and label a mockup.",
    h1: "Fake Handwriting Generator for Props",
    intro: "Make a fictional journal page, a story prop or a design mockup with a handwriting font. Use invented details rather than copying a real person’s writing.",
    sections: [
      {
        heading: "Try a field journal entry",
        body: "Start with “Day 4, North Ridge. The tracks turn east at the stream.” Put the date on its own line and leave a gap before the observation. Lined paper suits a field notebook."
      },
      {
        heading: "Check it at the size people will see",
        body: "For a slide, shrink the preview to the size of the final image. If the date disappears, use darker ink or a simpler style. Label the image as a mockup when sharing it."
      }
    ],
    cta: {
      label: "Make a sample prop",
      href: "/#editor"
    },
    faq: [
      {
        question: "Can I make a blank-paper prop?",
        answer: "Yes. Choose blank paper and leave wide margins for sketches or annotations after printing."
      },
      {
        question: "Can I use this to reproduce a signature?",
        answer: "No. Use fictional text for props, never a simulated signature or a document presented as someone else’s work."
      }
    ]
  },
  {
    keyword: "pdf to handwriting",
    slug: "pdf-to-handwriting",
    canonicalPath: "/pdf-to-handwriting",
    title: "PDF to Handwriting: Copy Text and Fix Line Breaks | Niblume",
    description: "Turn selectable PDF text into handwritten notes. Fix split words, remove repeated headers and check the reading order before exporting.",
    h1: "PDF to Handwriting from Pasted Text",
    intro: "Open the PDF in your reader and select a sentence. If you can copy it, paste the text into Niblume. The editor accepts text, not PDF uploads.",
    sections: [
      {
        heading: "Copy one column at a time",
        body: "For two-column lecture notes, copy the left column first, then the right. Check that the last sentence of each column leads into the next one. Remove page numbers and repeated headers."
      },
      {
        heading: "Repair broken paragraphs",
        body: "If every line ends early, remove the line breaks inside each paragraph. Join words split across lines, such as “hand-” and “writing”, but keep intentional hyphens and paragraph breaks."
      }
    ],
    cta: {
      label: "Paste extracted text",
      href: "/#editor"
    },
    faq: [
      {
        question: "What if I cannot select any words?",
        answer: "A scanned page may contain only an image. Use text recognition in your PDF reader if available, or transcribe the passage and check it against the scan."
      },
      {
        question: "Will tables and images stay in place?",
        answer: "No. The editor lays out plain text on new paper. For a table, rewrite each row as a labelled line before pasting."
      }
    ]
  }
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
