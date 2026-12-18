import { Link } from "react-router-dom";
import { Editor } from "@/components/Editor";
import { OutputComparison } from "@/components/OutputComparison";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { QaControls } from "@/components/QaControls";
import { Seo } from "@/components/Seo";
import { ALL_FAQ_ITEMS, FAQ_GROUPS } from "@/content/faq";
import { LANDING_PAGES } from "../../shared/landing-pages.ts";
import { PricingContent } from "@/components/PricingContent";
import { homeJsonLd } from "@/lib/schema";
import {
  HOME_FREE_EXPORT_PAGES_PER_MONTH,
  HOME_SECTIONS,
  type HomeSection,
  type HomeSectionCta,
} from "@/content/home-sections";
import { pricingOverviewMarkup } from "../../shared/pricing-markup";

type PlanPrice = {
  planName: string;
  amount: string;
  period: string;
};

/**
 * Reads the Pro plan name and amount out of the plan contract markup so the
 * home page upsell can never quote a price (or a plan name) that /pricing does
 * not show. No amount or plan name is written in this component.
 */
function readProPriceFromContract(yearly: boolean): PlanPrice {
  const markup = pricingOverviewMarkup(yearly);
  const proCard = markup.slice(markup.indexOf("pricing-option-pro"));
  const planName = (/<h2>([^<]*)/.exec(proCard)?.[1] ?? "").trim();
  const amountMatch = /<p class="pricing-amount"[^>]*>([^<]*)<span>([^<]*)<\/span>/.exec(proCard);
  return {
    planName,
    amount: (amountMatch?.[1] ?? "").trim(),
    period: (amountMatch?.[2] ?? "").trim(),
  };
}

const PLAN_PRICES: Record<NonNullable<HomeSectionCta["priceFrom"]>, PlanPrice> = {
  proMonthly: readProPriceFromContract(false),
  proYearly: readProPriceFromContract(true),
};

function ContractCta({
  cta,
  variant,
}: {
  cta: HomeSectionCta;
  variant: "primary" | "secondary";
}) {
  const price = cta.priceFrom ? PLAN_PRICES[cta.priceFrom] : null;
  const parts: string[] = [cta.label];
  if (price) {
    if (price.planName && !cta.label.toLowerCase().includes(price.planName.toLowerCase())) {
      parts.push(price.planName);
    }
    if (price.amount) parts.push(`${price.amount}${price.period}`);
  }
  const className = `btn btn-${variant}`;
  const label = parts.join(" · ");
  if (cta.href.startsWith("/#")) {
    return (
      <a
        className={className}
        href={cta.href}
        onClick={(event) => {
          const editor = document.getElementById("editor");
          if (!editor) return;
          event.preventDefault();
          editor.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
      >
        {label}
      </a>
    );
  }
  return (
    <Link className={className} to={cta.href}>
      {label}
    </Link>
  );
}

/** The exact sample text shown on both sides of the before/after comparison. */
function RevisionSampleLines() {
  return (
    <>
      Revision notes — Chapter 4
      <br />
      1. Light travels in straight lines.
      <br />
      2. A shadow forms when an object blocks the light.
    </>
  );
}

/**
 * Before/after mock for the home-sections example. Reuses the OutputComparison
 * sheet classes: the same text once as typed input, once as the handwriting-
 * style export page. Typographic markup only; no editor logic is involved.
 */
function BeforeAfterExample() {
  return (
    <div
      className="compare-pair"
      role="img"
      aria-label="Side-by-side example: the same revision notes shown first as typed input and then as the exported handwriting-style page. The words are identical; only the layout changes."
    >
      <span className="sr-only">
        Side-by-side example: the same revision notes shown first as typed input and then as the exported handwriting-style page. The words are identical; only the layout changes.
      </span>
      <div className="compare-row">
        <figure className="compare-card">
          <figcaption className="compare-label">Before — the text as pasted (typed input)</figcaption>
          <article className="compare-sheet is-print">
            <div className="compare-print-latin">
              <RevisionSampleLines />
            </div>
          </article>
        </figure>
        <figure className="compare-card">
          <figcaption className="compare-label">After — the same text as a handwriting page (exported PDF/PNG)</figcaption>
          <article className="compare-sheet is-lined">
            <div className="compare-hand-latin">
              <RevisionSampleLines />
            </div>
            <div className="compare-sheet-footer">Niblume · A4 lined · PDF/PNG</div>
          </article>
        </figure>
      </div>
      <p className="compare-caption compare-caption--after">
        The two panels match word for word; what changes is the paper, margins, line spacing, and handwriting-style font — not a single character.
      </p>
    </div>
  );
}

/** Related faq.ts entries inlined under the FAQ supplement section, with a link to the full FAQ below. */
function FaqSupplementInline() {
  const related = ALL_FAQ_ITEMS.filter((item) => item.id === 1 || item.id === 4);
  return (
    <>
      <div className="home-faq-list">
        {related.map((item) => (
          <div className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item" key={item.id}>
            <h3 className="q">{item.question}</h3>
            <p className="muted">{item.answer}</p>
          </div>
        ))}
      </div>
      <p className="prose-muted">
        Both answers are included in the full FAQ section on this page: <a href="#faq">jump to the FAQ</a>.
      </p>
    </>
  );
}

function HomeLongFormSections() {
  return (
    <>
      {HOME_SECTIONS.map((section: HomeSection) => (
        <section className="section copy-card-section" id={section.id} key={section.id}>
          <div className="copy-stack-block">
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph, index) => (
              <p className="prose-muted" key={`${section.id}-paragraph-${index}`}>
                {paragraph}
              </p>
            ))}
            {section.items ? (
              <ul className="list-plain">
                {section.items.map((item, index) => (
                  <li key={`${section.id}-item-${index}`}>{item}</li>
                ))}
              </ul>
            ) : null}
          </div>
          {section.id === "before-after-real-example" ? <BeforeAfterExample /> : null}
          {section.id === "faq-supplement-ai-and-guest-export" ? <FaqSupplementInline /> : null}
          {section.upgradePrompt ? (
            <div
              className="copy-card copy-card--paper copy-card--inset copy-card--pad-8"
              id="free-export-limit"
            >
              <h3>Free includes {HOME_FREE_EXPORT_PAGES_PER_MONTH} export pages per month</h3>
              <p className="prose-muted">{section.upgradePrompt.text}</p>
              <div className="btn-row">
                <ContractCta cta={section.upgradePrompt.cta} variant="primary" />
              </div>
            </div>
          ) : null}
          {section.cta ? (
            <div className="btn-row">
              <ContractCta cta={section.cta} variant="primary" />
              {section.secondaryCta ? (
                <ContractCta cta={section.secondaryCta} variant="secondary" />
              ) : null}
            </div>
          ) : null}
        </section>
      ))}
    </>
  );
}

export function HomePage() {
  return (
    <>
      <Seo path="/" jsonLd={homeJsonLd()} />
      <Header />
      <main id="main" className="page-wrap">
        <div className="hero-block home-hero">
          <h1 className="display-md">Text to Handwriting Converter</h1>
          <p className="lede">
            Paste English or Hindi text, preview a handwriting-style page, and export a watermark-free PDF or PNG.
          </p>
        </div>
        <Editor />
        {import.meta.env.VITE_ENABLE_QA === "1" ? <QaControls /> : null}
        <OutputComparison />

        <section className="section copy-card-section" id="text-to-handwriting-converter">
          <div className="copy-stack-block">
            <h2>What this text to handwriting converter does</h2>
            <p className="prose-muted">
              This text to handwriting converter turns typed English or Hindi into a complete handwriting-style page. It keeps your wording exactly as written and changes the presentation, so you can preview, print, share, or reuse the result.
            </p>
          </div>

          <div className="how-grid">
            <article className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6">
              <h3>1. Paste your English or Hindi text</h3>
              <p className="prose-muted">
                Open the editor above and paste or type English or Hindi. Paragraph breaks and punctuation stay in the order you entered them.
              </p>
            </article>
            <article className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6">
              <h3>2. Choose a style, paper, and margins</h3>
              <p className="prose-muted">
                Choose a licensed handwriting style, lined, blank, or grid paper, then adjust margins, line spacing, font size, and ink colour as needed.
              </p>
            </article>
            <article className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6">
              <h3>3. Preview and export</h3>
              <p className="prose-muted">
                Check the live page preview, then export a watermark-free PDF for printing or a PNG for documents, slides, and messages.
              </p>
            </article>
          </div>
        </section>

        <section className="section copy-card-section" id="three-line-note-example">
          <div className="copy-stack-block">
            <h2>Real three-line note, before and after conversion</h2>
            <p className="prose-muted">
              This example uses the same three lines on both sides. The words do not change; the handwriting-style font, paper, margins, and line spacing do.
            </p>
          </div>
          <BeforeAfterExample />
        </section>

        <section className="section copy-card-section" id="text-to-handwriting-limits">
          <div className="copy-stack-block">
            <h2>What this converter does not do</h2>
            <p className="prose-muted">
              It does not write or rewrite your content, generate AI text, clone a real person’s handwriting, or scan a handwriting sample. It is a typesetting tool: your exact text is placed on a page using licensed handwriting-style fonts and layout controls.
            </p>
          </div>
        </section>

        <section className="section copy-card-section" id="text-to-handwriting-faq">
          <div className="copy-stack-block">
            <h2>Text to handwriting converter FAQ</h2>
            <p className="prose-muted">
              Everything you need to know before using the homepage editor.
            </p>
          </div>
          <div className="home-faq-list">
            <div className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item">
              <h3 className="q">Do I need an account?</h3>
              <p className="muted">No. You can use the editor and export without signing up. An account is useful only when you want your monthly allowance to stay linked to you across days.</p>
            </div>
            <div className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item">
              <h3 className="q">Which output formats can I download?</h3>
              <p className="muted">You can export PDF and PNG. PDF is suited to fixed-size printing and sharing; PNG is suited to inserting into documents, slides, or messages.</p>
            </div>
            <div className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item">
              <h3 className="q">Does a PDF export work?</h3>
              <p className="muted">Yes. The PDF reproduces the A4 page you preview, including the selected paper, margins, line spacing, font, and ink colour.</p>
            </div>
            <div className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item">
              <h3 className="q">Are the downloads watermarked?</h3>
              <p className="muted">No. PDF and PNG downloads are watermark-free for guests and signed-in Free users as well as Pro users.</p>
            </div>
          </div>
        </section>

        <section className="section copy-card-section">
          <h2>Typed notes should not have to stay in a print font</h2>
          <div className="copy-cards">
            <div className="copy-card copy-card--paper">
              <p className="prose-muted">
                Typing is fast. Handwriting a full page is slow. A decorative font in a document is not the same as a page with lined, blank, or grid paper, margins, and a handwriting-style layout.
              </p>
            </div>
            <div className="copy-card copy-card--paper">
              <p className="prose-muted">
                If you need a page for personal notes, revision, a letter, a journal, or a classroom example — in English or Hindi — you should be able to preview it and export PDF or PNG without setting up an account first.
              </p>
            </div>
          </div>
        </section>

        <section className="section copy-card-section">
          <h2>How Niblume turns text into handwriting</h2>
          <div className="copy-cards">
            <div className="copy-card copy-card--sheet">
              <p className="prose-muted">
                Niblume is a browser-based typography tool. You type or paste text, choose a licensed handwriting-style font and paper, preview the page, and export PDF or PNG.
              </p>
            </div>
            <div className="copy-card copy-card--sheet">
              <p className="prose-muted">
                The output is typographic, not AI-generated and not a scan of anyone’s real handwriting. Niblume does not write content for you or clone your handwriting, and you do not upload a handwriting sample. Niblume is not an official school, board, or government service.
              </p>
            </div>
          </div>
        </section>

        <section className="section copy-card-section">
          <h2>How it works</h2>
          <div className="how-grid">
            <article className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6">
              <h3>1. Paste or type your text</h3>
              <p className="muted">Add English or Hindi text in the editor. You can switch language without leaving the page.</p>
            </article>
            <article className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6">
              <h3>2. Choose a style and paper</h3>
              <p className="muted">Pick a handwriting style and lined, blank, or grid paper. Adjust margins, line spacing, and ink colour if you need to.</p>
            </article>
            <article className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6">
              <h3>3. Preview and export</h3>
              <p className="muted">Check the page in the preview, then download PDF or PNG from this online editor. The first useful export can be done without an account, within Free limits.</p>
            </article>
          </div>
        </section>

        <HomeLongFormSections />

        <section className="section copy-card-section">
          <div className="copy-stack-grid">
            <div>
              <h2>Choose a handwriting style</h2>
              <p className="prose-muted">
                Free includes 11 basic styles, including usable Latin and Devanagari handwriting styles. Pro unlocks all 23 licensed styles (the 11 Free styles plus 12 Pro styles), including natural journal, cursive, signature, and marker looks. Niblume does not clone your own handwriting. Browse the full catalogue of <Link to="/handwriting-styles">handwriting styles</Link> before you pick one. For how the font, ink colour, and paper settings work together, the custom handwriting generator walkthrough is on this page below. You can also use the <Link to="/text-to-handwritten">text to handwritten</Link> tool.
              </p>
            </div>
            <div id="hindi-support">
              <h2>English and Hindi</h2>
              <p className="prose-muted">
                The interface is in English. The editor can preview and export both English and Hindi (Devanagari). Hindi is a first-class input and rendering capability, not a leftover print font. For a focused walkthrough, see the{" "}
                <Link to="/hindi">Hindi support page</Link>, including how <Link to="/hindi">hindi handwriting</Link> pages are previewed and exported.
              </p>
            </div>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Download PDF or PNG</h2>
            <p className="prose-muted">
              Both Free and Pro can export watermark-free PDF and PNG files from this online editor, including for guests. Pro adds higher export quality.
            </p>
          </div>
          <div className="uses-grid">
            <div className="copy-card copy-card--sheet copy-card--inset copy-card--pad-8">
              <h2>Appropriate uses</h2>
              <p className="prose-muted">Niblume is designed for:</p>
              <ul className="list-plain">
                <li>Personal notes and organisation</li>
                <li>Revision materials for your own learning</li>
                <li>Letters and journals</li>
                <li>Accessibility needs, when writing at length is difficult and you still want a handwritten look</li>
                <li>Teacher or classroom examples, where that is allowed</li>
              </ul>
              <p className="prose-muted">These are the uses we show on the site. Read Acceptable Use before you export.</p>
            </div>
            <div className="copy-card copy-card--paper copy-card--inset copy-card--pad-8">
              <h2>What Niblume does not do</h2>
              <ul className="list-plain">
                <li>We do not build or sell features whose purpose is to evade teachers, OCR, or detection tools.</li>
                <li>We do not offer a Lifetime plan.</li>
                <li>We do not promise unlimited pages or unlimited previews. Every plan has caps.</li>
                <li>Maths, tables, and languages beyond Hindi are not included. Niblume does not clone your handwriting.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section home-pricing-section">
          <PricingContent />
        </section>

        <section className="section copy-card-section" id="search-guides">
          <div className="copy-stack-block">
            <h2>Other names for this converter</h2>
            <p className="prose-muted">
              The editor on this page is the same tool behind many common search names. Each guide below explains one
              of those names — what it covers and where it stops — and every guide links back to this converter. The
              handwriting generator guide itself now lives on this page, in the sections above.
            </p>
            <ul className="list-plain">
              {LANDING_PAGES.map((page) => (
                <li key={page.slug}>
                  <Link to={page.canonicalPath}>{page.keyword}</Link>
                  {" — "}
                  {page.intentSummary}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section copy-card-section" id="faq">
          <h2>Frequently asked questions</h2>
          {FAQ_GROUPS.map((group) => (
            <div key={group.heading}>
              <h3>{group.heading}</h3>
              <div className="home-faq-list">
                {group.items.map((item) => (
                  <div className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item" key={item.id}>
                    <h3 className="q">{item.question}</h3>
                    <p className="muted">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <p>
            The full answer set is also available on this page for visitors searching for a <Link to="/">text to handwriting converter</Link>.
          </p>
        </section>

        <section className="section copy-card-section">
          <div className="copy-card copy-card--sheet copy-card--inset cta-inset">
            <h2>Convert your text now</h2>
            <p className="prose-muted">
              Open the text to handwriting converter, paste your text, and preview a handwriting-style page. You can start without an account.
            </p>
            <div className="btn-row">
              <a className="btn btn-primary" href="/#editor">Start converting</a>
              <Link className="btn btn-secondary" to="/pricing">See pricing</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
