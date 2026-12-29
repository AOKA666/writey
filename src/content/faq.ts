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
        "answer": "No. You can paste text, preview a page, and download a watermark-free PDF or PNG without signing in. Log in with Google or email only if you want to keep your monthly quota across days or subscribe to Pro. Saved export history is not currently provided."
      },
      {
        "id": 2,
        "question": "How does the text to handwriting converter work?",
        "answer": "You paste or type text, choose a handwriting style and paper, preview the page in this online editor, and download PDF or PNG. You can also set margins, line spacing, ink colour, and optional natural variation for appearance."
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
        "answer": "Yes. The editor supports English and Hindi (Devanagari) for preview and PDF or PNG export. See the Hindi support page for a focused walkthrough."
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
        "answer": "You can download watermark-free PDF or PNG on Free and Pro, including as a guest. Pro adds higher export quality."
      },
      {
        "id": 9,
        "question": "Do Free exports have a watermark?",
        "answer": "No. Guest Free, signed-in Free, and Pro exports are all watermark-free."
      },
      {
        "id": 10,
        "question": "Do you keep the text I paste?",
        "answer": "We do not keep your source text as a long-term archive. If an export is processed on a server, the text is handled only as needed to complete the task and is not written into analytics logs. Exact retention of short-lived files is described in the Privacy Policy."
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
        "answer": "Free includes 11 basic styles, including usable Latin and Devanagari handwriting styles. The current Free range includes 9 Latin styles and 2 Devanagari styles; it does not support uploading your own TTF or OTF fonts. Free is $0 and allows up to 8 watermark-free export pages per calendar month at standard quality. Daily preview and per-job caps also apply."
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
