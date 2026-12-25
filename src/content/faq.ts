/** Frozen FAQ copy from seo-copy-freeze / faq-schema.md. Do not rewrite answers. */
export type FaqItem = {
  id: number;
  question: string;
  answer: string;
};

export type FaqGroup = {
  heading: string;
  items: FaqItem[];
};

export const FAQ_GROUPS: FaqGroup[] = [
  {
    "heading": "Getting started",
    "items": [
      {
        "id": 1,
        "question": "Do I need an account to convert text to handwriting?",
        "answer": "You do not need an account to try the converter. Open the homepage editor, paste or type your text, select a language, handwriting style, and paper, then use Live Preview to check the result. The Preview and Download PDF controls become available as you work, while the export action is disabled until the editor contains text. Guests can create and download files within the usage limits shown in the editor. Signing in is useful when you want your guest quota to remain associated with your account across days. The editor does not provide a saved export history, so keep the source text and download any finished file you need. If a preview is interrupted, the editor reports that the text is still present; return to the input area, correct it, and refresh rather than pasting everything again."
      },
      {
        "id": 2,
        "question": "How does the text to handwriting converter work?",
        "answer": "The converter renders the text you supply with a licensed handwriting-style font and a page layout; it does not generate or rewrite the words. In the homepage editor, choose English or Hindi, select a style and paper, adjust the font size, margins, line spacing, and ink, then check the live result. Natural variation can add slight tilt, pressure, or drift for visual texture, but it does not imitate a person’s exact handwriting. A reliable review routine is to check the source text first, compare the preview for dropped words and awkward line breaks, and test one page before handling a longer document. If a line looks crowded, increase line spacing before reducing the font size. If copied source text creates breaks after every line, remove those breaks. The final PDF or PNG follows the preview, including the selected typography and layout."
      },
      {
        "id": 3,
        "question": "What can I use Niblume for?",
        "answer": "Niblume is for personal notes, revision, letters, journals, accessibility needs, and teacher or classroom examples. It is not positioned for submitting generated pages as handwritten school work when that would break your institution’s rules. Read Acceptable Use before you export."
      },
      {
        "id": 4,
        "question": "Does Niblume use generative AI?",
        "answer": "No. Niblume is a browser-based typography tool. It uses licensed handwriting-style fonts and page-layout controls to render the text you enter. It does not call a generative AI model, write content for you, or clone a person’s handwriting."
      }
    ]
  },
  {
    "heading": "Languages",
    "items": [
      {
        "id": 5,
        "question": "Can I convert Hindi text as well as English?",
        "answer": "Yes, the editor accepts Hindi in Devanagari script and can render it for preview and export. Select the Hindi option before pasting so the editor uses a Devanagari-compatible style, then inspect the top line for vowel signs, nasal marks, and conjuncts. A useful test is “आज की कहानी”: confirm that the matras remain attached to the correct letters and that no mark touches the line above. If marks crowd one another, increase line spacing rather than rewriting the words. The English and Hindi controls change the rendering context, not the meaning of your input. The site interface remains in English, while the text area, preview, PDF, and PNG can contain Hindi. For a complete example, open the homepage editor, switch to Hindi, paste a short paragraph, select a Devanagari style, and review the preview before exporting."
      },
      {
        "id": 6,
        "question": "Is the website available in Hindi?",
        "answer": "No. The interface is in English. Hindi is supported for input, preview, and export, not as a full Hindi interface."
      },
      {
        "id": 7,
        "question": "Does Niblume support other Indian languages?",
        "answer": "No. Languages beyond English and Hindi are not included. They may be considered later and are not sold as a current add-on."
      }
    ]
  },
  {
    "heading": "Exports",
    "items": [
      {
        "id": 8,
        "question": "What file formats can I download?",
        "answer": "The editor provides two export formats. PDF preserves a document as a sequence of A4 pages and is the practical choice for printing several pages or keeping one file per worksheet. PNG creates a page image, which is convenient when you want to share or insert one page as a picture. Both formats are generated from the checked preview and use the selected style, paper, ink, margins, and spacing. Choose the format before checking the final result: use PDF for a printable packet and PNG for a single image. Then review spelling, page order, line breaks, and margins in the preview. If the content is too large for one export, split it into smaller sections rather than making the text unreadably small. The Download PDF and Download PNG controls stay disabled for empty input and only become usable when there is text to export."
      },
      {
        "id": 9,
        "question": "Do Free exports have a watermark?",
        "answer": "No. Guest Free, signed-in Free, and Pro exports are all watermark-free."
      },
      {
        "id": 10,
        "question": "Do you keep the text I paste?",
        "answer": "The editor is designed around browser-based creation and does not provide a long-term archive of source text or exported files. The editor states that your source text is not uploaded for long-term storage; if a short-lived processing step is required, the text is handled only to complete that task and is not written into analytics logs. Avoid entering confidential or sensitive material unless that use is appropriate under the site’s policies. You can review and remove text directly in the input area before generating a preview. After exporting, the downloaded file is placed in your browser’s download location and is governed by your own device and file-sharing settings. There is no saved export history to reopen from an account, so retain a personal copy if you need it later. The Privacy Policy provides the authoritative details for any short-lived processing and site data practices."
      },
      {
        "id": 11,
        "question": "How long can I re-download a file?",
        "answer": "Saved export history is not currently provided. In the current product, PDF and PNG files download in your browser and are not kept in an account history you can reopen later. Download again from the editor if you still have the text open."
      }
    ]
  },
  {
    "heading": "Accounts and limits",
    "items": [
      {
        "id": 12,
        "question": "What are the Free plan limits?",
        "answer": "Free includes 11 basic styles, including usable Latin and Devanagari handwriting styles. Free is $0 and allows up to 8 watermark-free export pages per calendar month at standard quality. Daily preview and per-job caps also apply."
      },
      {
        "id": 13,
        "question": "What are the Pro plan limits?",
        "answer": "Free downloads are already watermark-free. Pro adds all 23 licensed styles (the 11 Free styles plus 12 Pro styles), including natural journal, cursive, signature, and marker looks, plus higher export quality and up to 150 export pages per calendar month. Pro is $3.99 per month or $39 per year, in USD. Daily preview and per-job caps still apply."
      },
      {
        "id": 14,
        "question": "What happens when I reach my page cap?",
        "answer": "You can still open the editor and edit your text, but a new export that would exceed the cap is refused. You can wait for the quota to reset, or upgrade to Pro if you are on Free. We do not sell an add-on pack."
      },
      {
        "id": 15,
        "question": "Are previews unlimited if I upgrade?",
        "answer": "No. Pro raises the daily preview cap; it does not remove the cap. After you reach the daily preview limit, you can keep editing and wait until the next reset."
      },
      {
        "id": 16,
        "question": "Why do I need an account for Pro?",
        "answer": "An account is required so we can bill the subscription and apply your quota. Guest use remains available on Free for the first useful preview and export. Saved export history is not currently provided."
      }
    ]
  },
  {
    "heading": "Acceptable use",
    "items": [
      {
        "id": 17,
        "question": "Is it okay to submit these pages as handwritten school work?",
        "answer": "No, not if that would break your school or college rules. You are responsible for how you use anything you export. See Acceptable Use for allowed uses and academic integrity rules."
      },
      {
        "id": 18,
        "question": "Do you offer tools to make pages harder to detect?",
        "answer": "No. We will not build or sell features whose purpose is to evade teachers, OCR, or detection tools. Optional natural variation (tilt, ink pressure, slight drift) is for appearance only."
      },
      {
        "id": 19,
        "question": "Does Niblume clone my handwriting?",
        "answer": "No. Niblume does not clone your own handwriting. It uses licensed handwriting-style fonts. Handwriting cloning is not a feature or a paid add-on."
      }
    ]
  },
  {
    "heading": "Plans, payments, and refunds",
    "items": [
      {
        "id": 20,
        "question": "How much does Pro cost?",
        "answer": "Pro is $3.99 per month or $39 per year, in USD. It renews automatically for the selected billing cycle until cancelled. Applicable taxes will be shown at checkout."
      },
      {
        "id": 21,
        "question": "Is Pro unlimited?",
        "answer": "No. Pro has a monthly cap of 150 export pages, and previews have daily and per-job caps. Neither plan is unlimited."
      },
      {
        "id": 22,
        "question": "Can I buy a Lifetime plan or a Business plan?",
        "answer": "No. We do not sell a Lifetime plan. Business, Teams, or Education access, if shown, is waitlist or contact only and has no public price."
      },
      {
        "id": 23,
        "question": "How do payments and taxes work?",
        "answer": "Waffo Pancake acts as merchant of record and processes checkout, payments, taxes, receipts, and refunds. Niblume does not store full card numbers or payment credentials. Applicable taxes will be shown at checkout."
      },
      {
        "id": 24,
        "question": "What is your refund policy?",
        "answer": "The first successful charge for a new Pro subscription is eligible for a full refund when requested within 7 calendar days and no successful Pro export has been completed. Duplicate charges, service errors, and mandatory legal rights are also covered by our Refund Policy."
      },
      {
        "id": 25,
        "question": "How do I join the Teams or Education waitlist?",
        "answer": "Email `support@text2handwriting.site` for Business, Teams, or Education enquiries. These are not currently available as checkout plans."
      }
    ]
  },
  {
    "heading": "Handwriting generator",
    "items": [
      {
        "id": 26,
        "question": "How does the handwriting generator work?",
        "answer": "Type or paste English or Hindi text in the Niblume editor, select a handwriting style and paper, adjust the layout, preview the page, and export PDF or PNG."
      },
      {
        "id": 27,
        "question": "Does the generator copy my personal handwriting?",
        "answer": "No. Niblume uses licensed handwriting-style fonts and does not ask for a handwriting sample or clone your handwriting."
      },
      {
        "id": 28,
        "question": "Can a generated page be used for school work?",
        "answer": "Only when your school or institution permits it. Niblume is not intended to help present generated pages as personally handwritten work when that would violate a rule."
      }
    ]
  }
];

export const ALL_FAQ_ITEMS: FaqItem[] = FAQ_GROUPS.flatMap((group) => group.items);

export const HOME_FAQ: FaqItem[] = [
  {
    id: 301,
    question: "Is the handwriting converter free to use?",
    answer: "Yes. You can use 11 styles and export up to 8 pages per calendar month without signing in. Guest downloads have no watermark. Daily limits also apply.",
  },
  {
    id: 302,
    question: "Can I import a Word document or a PDF?",
    answer: "Copy the text from Word or a PDF reader and paste it into the editor. Direct file uploads are not supported. If you cannot select text in a scanned PDF, use text recognition first.",
  },
  {
    id: 303,
    question: "Can I change the ink colour and paper?",
    answer: "Yes. Try blue, navy or black ink on blank, lined or grid paper. Changing the paper keeps your text, so you can compare layouts before downloading.",
  },
  ...ALL_FAQ_ITEMS.filter(({ id }) => [5, 8, 10, 17, 19].includes(id)),
];

export const HINDI_FAQ: FaqItem[] = [
  {
    id: 101,
    question: "Can I export Hindi pages without an account?",
    answer:
      "Yes. Guest users can preview and complete a useful Free export online, including Hindi text, and download PDF or PNG within plan limits.",
  },
  {
    id: 102,
    question: "Is the whole website in Hindi?",
    answer:
      "No. The interface is in English. Hindi is supported for input, preview, and export.",
  },
  {
    id: 103,
    question: "Is Hindi the main focus of the whole site?",
    answer:
      "No. This page explains one supported language in the same English and Hindi converter.",
  },
];

export const PRICING_FAQ: FaqItem[] = [
  {
    id: 201,
    question: "Is Pro unlimited?",
    answer:
      "No. Pro allows up to 150 export pages per month, and previews have daily caps.",
  },
  {
    id: 202,
    question: "Do I need to pay to try Niblume?",
    answer:
      "No. The Free plan is $0, and guest downloads are watermark-free. Monthly limits still apply.",
  },
  {
    id: 203,
    question: "Can I buy a Lifetime plan?",
    answer: "No. We do not sell a Lifetime plan.",
  },
];
