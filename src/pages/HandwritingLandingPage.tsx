import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Seo } from "@/components/Seo";
import { configuredSiteUrl } from "@/content/site";
import { buildWebPageJsonLd } from "../../shared/jsonld.ts";
import { LANDING_PAGES, type LandingPageDefinition, type LandingPageFaq } from "../../shared/landing-pages.ts";
import { Editor } from "@/components/Editor";

/** Widened once so the template reads plain sections/FAQ arrays instead of const tuples. */
const LANDING_PAGE_LIST: readonly LandingPageDefinition[] = LANDING_PAGES;

/**
 * /handwriting-converter body. The embedded editor is the site converter:
 * paste → choose a style and paper → preview → export watermark-free PDF/PNG.
 * The eight sections below the tool are unique to this page.
 */
function ConverterCompareMock() {
  const sampleLines = (
    <>
      Notes for Monday
      <br />
      <br />
      - Return the library books
      <br />
      - Revise chapter 4 on light and shade
      <br />
      - Ask about the two unclear questions
    </>
  );
  return (
    <div
      className="compare-pair"
      role="img"
      aria-label="Side-by-side typographic mock: the same note with only a handwriting font applied, and the same note converted into a full page with lined paper, a margin, and even line spacing."
    >
      <span className="sr-only">
        Side-by-side typographic mock: the same note with only a handwriting font applied, and the same note converted into a full page with lined paper, a margin, and even line spacing.
      </span>
      <div className="compare-row">
        <figure className="compare-card">
          <figcaption className="compare-label">Handwriting font only — letter shapes change</figcaption>
          <article className="compare-sheet is-print">
            <div className="compare-hand-latin">{sampleLines}</div>
          </article>
        </figure>
        <figure className="compare-card">
          <figcaption className="compare-label">Converter output — the whole page is set</figcaption>
          <article className="compare-sheet is-lined">
            <div className="compare-hand-latin">{sampleLines}</div>
            <div className="compare-sheet-footer">Niblume · A4 lined · PDF/PNG</div>
          </article>
        </figure>
      </div>
      <p className="compare-caption compare-caption--after">
        The words are identical in both panels. The font alone changes letter shapes; the converter also arranges the paper, margins, line spacing, and page breaks — which is what turns the text into a usable page.
      </p>
    </div>
  );
}

function ConverterPageContent({ faq }: { faq: readonly LandingPageFaq[] }) {
  return (
    <>
      <Editor />
      <div className="free-generator-answer">
        <section className="section copy-card-section" id="converter-whole-page">
          <div className="copy-stack-block">
            <h2>The converter changes the whole page: style, paper, line spacing, ink colour</h2>
            <p className="prose-muted">
              A handwriting converter earns its name by returning a complete page, and that is what this text to handwriting converter does. Instead of recolouring a few lines, it re-sets everything you paste onto a full A4 sheet: one of the licensed handwriting styles, lined, blank, or grid paper, adjustable margins, line spacing, and font size, and blue, black, or navy ink. Each control applies to the whole page at once, and the preview re-renders immediately, so the combined effect of style, paper, spacing, and ink is visible before you export anything. The wording never changes: paste your text, convert it, and the words, punctuation, and paragraph breaks stay exactly as written.
            </p>
            <p className="prose-muted">
              You can use this handwriting converter online in any browser — nothing to install, nothing to upload, and no handwriting sample required. If you want to compare faces first, browse the full catalogue of <Link to="/handwriting-styles">handwriting styles</Link>: 11 Free styles and 12 Pro styles, including Devanagari faces for Hindi.
            </p>
          </div>
        </section>

        <section className="section copy-card-section" id="converter-vs-font">
          <div className="copy-stack-block">
            <h2>Converter vs handwriting font: an on-page comparison</h2>
            <p className="prose-muted">
              A handwriting font on its own changes only the shapes of the letters in the lines you apply it to. The paper, margins, line spacing, ink colour, and what happens when text runs past one page are still left to you. A handwriting converter treats those as part of the same job. The mock below shows the difference on the same note: on the left, only the letter shapes have changed; on the right, the text has been converted into a complete page.
            </p>
          </div>
          <ConverterCompareMock />
        </section>

        <section className="section copy-card-section" id="converter-three-steps">
          <div className="copy-stack-block">
            <h2>Three steps: paste, choose a style, export</h2>
            <p className="prose-muted">
              To convert text to handwriting online, work through three steps in the editor at the top of this page:
            </p>
          </div>
          <div className="how-grid">
            <article className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6">
              <h3>1. Paste your text</h3>
              <p className="muted">Paste or type your English or Hindi paragraph in the editor above. Keep the wording, punctuation, and paragraph breaks you want on the finished page — the converter never rewrites them.</p>
            </article>
            <article className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6">
              <h3>2. Choose a style and paper</h3>
              <p className="muted">Pick a handwriting style and lined, blank, or grid paper, then set the ink colour. Adjust margins, line spacing, and font size until the preview looks right.</p>
            </article>
            <article className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6">
              <h3>3. Export PDF or PNG</h3>
              <p className="muted">Download a watermark-free PDF or PNG. The first useful export works without an account, within the Free limits shown in the editor.</p>
            </article>
          </div>
        </section>

        <section className="section copy-card-section" id="converter-languages">
          <div className="copy-stack-block">
            <h2>Full-paragraph English and Hindi support</h2>
            <p className="prose-muted">
              The converter accepts whole paragraphs, not single lines. Paste multi-sentence text and it keeps every sentence, list line, and paragraph break, then flows the content across as many A4 pages as needed. The language toggle switches between English (Latin) and Hindi (Devanagari); Devanagari is rendered with its own licensed handwriting fonts, and both scripts can be mixed on one page while keeping the order you pasted.
            </p>
            <p className="prose-muted">
              For a focused walkthrough of Hindi input, preview, and export, see the <Link to="/hindi">Hindi support page</Link>.
            </p>
          </div>
        </section>

        <section className="section copy-card-section" id="converter-preview-export">
          <div className="copy-stack-block">
            <h2>Preview before export: what you see is what you export</h2>
            <p className="prose-muted">
              The preview uses the same layout as the downloaded file, so the page you check is the page you get. Use it to catch a wrong line break, a cramped margin, or an awkward page break before touching your monthly export allowance — previews do not count as exports; only real downloads do.
            </p>
            <p className="prose-muted">
              When the preview looks right, export a watermark-free PDF for printing or sharing at A4 size, or a PNG for slides, documents, and messages. Both formats are watermark-free on Free and Pro, including for guests.
            </p>
          </div>
        </section>

        <section className="section copy-card-section" id="converter-uses">
          <div className="copy-stack-block">
            <h2>Suitable and unsuitable uses</h2>
          </div>
          <div className="uses-grid">
            <div className="copy-card copy-card--sheet copy-card--inset copy-card--pad-8">
              <h2>Suitable</h2>
              <p className="prose-muted">This converter is designed for:</p>
              <ul className="list-plain">
                <li>Personal notes and organisation</li>
                <li>Revision materials for your own learning</li>
                <li>Letters and journal pages</li>
                <li>Accessibility needs, when writing at length is difficult</li>
                <li>Teacher or classroom examples, where that is allowed</li>
              </ul>
            </div>
            <div className="copy-card copy-card--paper copy-card--inset copy-card--pad-8">
              <h2>Not suitable</h2>
              <ul className="list-plain">
                <li>Submitting generated pages as handwritten school work when that would break your institution’s rules</li>
                <li>Evading teachers, OCR, or detection tools — no feature is built or sold for that</li>
                <li>Cloning a real person’s handwriting or copying a signature</li>
                <li>Converting photos or scans — the converter accepts typed or pasted text only</li>
              </ul>
            </div>
          </div>
          <p className="prose-muted">
            Read <Link to="/acceptable-use">Acceptable Use</Link> before you export.
          </p>
        </section>

        <section className="section copy-card-section" id="converter-faq">
          <div className="copy-stack-block">
            <h2>FAQ: only questions unique to this converter</h2>
            <p className="prose-muted">
              These answers cover only what is specific to this page: what the converter accepts, whether the downloaded file stays editable, and how to check the page before exporting. For accounts, quotas, languages, payments, and refunds, the <Link to="/faq">full FAQ</Link> has the complete set.
            </p>
          </div>
          <div className="home-faq-list">
            {faq.map((item) => (
              <div
                className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item"
                key={item.question}
              >
                <h3 className="q">{item.question}</h3>
                <p className="muted">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section copy-card-section" id="converter-open">
          <div className="copy-card copy-card--sheet copy-card--inset cta-inset">
            <h2>Open the converter now</h2>
            <p className="prose-muted">
              The editor sits at the top of this page. Paste your text, choose a handwriting style and paper, check the preview, and export a watermark-free PDF or PNG — you can start without an account.
            </p>
            <div className="btn-row">
              <a className="btn btn-primary" href="#editor">
                Open the converter
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

/**
 * Reusable search landing page template. Titles, descriptions, H1s, intros,
 * sections, FAQs, and the tool CTA all come from the shared nine-page
 * definition in shared/landing-pages.ts. The handwriting-converter and
 * free-handwriting-generator slugs embed the editor on the page; the other
 * seven pages link back to the homepage editor (/#editor).
 */
export function HandwritingLandingPage({ slug }: { slug: string }) {
  const page = LANDING_PAGE_LIST.find((candidate) => candidate.slug === slug);
  if (!page) return null;

  const jsonLd = buildWebPageJsonLd({
    brand: "Niblume",
    origin: configuredSiteUrl(),
    path: page.canonicalPath,
    name: page.title,
    crumbs: [
      { name: "Home", path: "/" },
      { name: page.h1, path: page.canonicalPath },
    ],
    faq: [...page.faq],
  });

  return (
    <>
      <Seo path={page.canonicalPath} jsonLd={jsonLd} />
      <Header />
      <main id="main" className="page-wrap">
        <div className="hero-block">
          <h1 className="display-md">{page.h1}</h1>
          {page.slug === "handwriting-converter" ? (
            <p className="landing-editor-hint">
              The converter is directly below: paste your text, choose a style and paper, preview, then export a watermark-free PDF or PNG.
            </p>
          ) : (
            <>
              <p className="lede hero-note">{page.intro}</p>
              <div className="btn-row" style={{ marginTop: "1rem" }}>
                <Link className="btn btn-primary" to={page.cta.href}>
                  {page.cta.label}
                </Link>
              </div>
            </>
          )}
        </div>

        {page.slug === "handwriting-converter" ? (
          <ConverterPageContent faq={page.faq} />
        ) : page.slug === "free-handwriting-generator" ? (
          <>
            <p className="landing-editor-hint">Paste your text, choose a style and paper, then preview and export.</p>
            <Editor />
            <div className="free-generator-answer">
              <section className="section copy-card-section">
                <div className="copy-stack-block">
                  <h2>What the free generator does</h2>
                  <p className="prose-muted">
                    This free handwriting generator turns the text you provide into neatly arranged pages that use a selected handwriting style. It is a practical text to handwriting converter for notes, study sheets, lists, messages, and other material you have already written. Start in the editor above, paste or type English or Hindi, and choose the settings that suit the page. The generator preserves your words and paragraph breaks instead of inventing content, then lays the material out on A4 paper. Lined paper gives the result a familiar notebook structure, blank paper provides an uncluttered background, and grid paper helps with spacing or diagrams.
                  </p>
                  <p className="prose-muted">
                    The available style choices let you compare different lettering moods without changing the source. You can adjust font size, margins, line spacing, and ink colour, and you can enable natural variation to shape tilt, ink pressure, and drift. These controls change the presentation of the page, not the meaning or wording of the text. The live preview shows the result on the same page layout used for export, helping you check that line breaks, margins, paper choice, and lettering look right before downloading a file.
                  </p>
                  <p className="prose-muted">
                    Free use works without sign-up within the product limits shown in the editor and pricing information. You can create a preview and export eligible pages as PDF or PNG while your Free preview, export-job, per-export, and monthly page allowances remain available. Signing in is not required to begin, and no account is needed for the initial guest Free workflow. The editor also keeps your text while you try settings, so a small adjustment does not require writing everything again. Neither tier is unlimited; the displayed usage line and pricing page provide the current quotas and reset conditions.
                  </p>
                </div>
              </section>

              <section className="section copy-card-section">
                <div className="copy-stack-block">
                  <h2>What it cannot do</h2>
                  <p className="prose-muted">
                    The generator does not write your notes for you. It cannot create original study material, answer questions, summarize an article, translate between English and Hindi, or rewrite the text into a different meaning. It also cannot infer missing facts or correct the grammar of the pasted content. Every word and paragraph shown in the preview comes from the source supplied in the editor. If you need notes generated rather than converted, prepare those notes first and paste them into the tool.
                  </p>
                  <p className="prose-muted">
                    Although it can make text look like neat handwriting, this is not a forensic handwriting service. It does not clone an individual writer, reproduce a private signature, build a custom font from a photographed sample, or imitate the unique pressure and stroke patterns of a particular person. It does not scan an existing sheet of paper or convert an image into editable text. It also does not provide OCR, automatic spelling correction, PDF text extraction, or an assignment-writing workflow.
                  </p>
                  <p className="prose-muted">
                    The page output is typographic: it uses licensed handwriting fonts and controlled layout variations. It should not be presented as proof that a document was written by a human, and it is not intended to conceal authorship or bypass academic rules. Check the Acceptable Use guidance before submitting generated work, particularly in an educational setting. The service also cannot promise unlimited exports, unlimited previews, or exports beyond the current Free or Pro quotas. When an allowance is reached, the editor explains the limit rather than silently changing the document.
                  </p>
                </div>
              </section>

              <section className="section copy-card-section">
                <div className="copy-stack-block">
                  <h2>Realistic vs AI: honest difference</h2>
                  <p className="prose-muted">
                    A realistic handwriting generator and an ai handwriting generator sound similar, but the result should be judged by what it actually creates. Niblume renders your exact text in a licensed handwriting-style typeface and adds controlled variation such as slight tilt, ink-pressure appearance, and line drift. Those adjustments make the typography feel less mechanical while keeping the characters consistent and reproducible. The output looks suitable for a polished note page, but it is not a live pen trace with natural pen lifts, changing letter shapes, ink pooling, or individual variations in every stroke.
                  </p>
                  <p className="prose-muted">
                    The page is therefore best described as realistic handwriting-style output rather than a genuine handwritten artefact. Unlike a scanner-based workflow, it does not reproduce the texture, pressure, skew, and corrections of an existing physical page. Unlike a generative image model, it does not invent extra marks or reinterpret characters. That predictability is useful for notes that need to remain readable, searchable in the source editor, and consistent between preview and export.
                  </p>
                  <p className="prose-muted">
                    The distinction matters if you need forensic authenticity, legal evidence, a close copy of a named person, or a custom font built from handwriting samples. This page does none of those things. It provides an ai handwriting generator experience for arranging supplied content, while the visual design remains clear and honest about its font-based origin. Always review the preview for legibility and choose a style that suits the language and purpose rather than assuming that more variation automatically means more realism.
                  </p>
                </div>
              </section>

              <section className="section copy-card-section">
                <div className="copy-stack-block">
                  <h2>Export formats and limits</h2>
                  <p className="prose-muted">
                    After the preview is ready, choose the format that matches where you will use the page. Download PDF when you need a document for printing, sharing, or saving as a multi-page file. Download PNG when you need an image for a presentation, message, or another place that accepts raster graphics. The preview represents the selected layout, and both formats are generated from the same supplied text and settings. The editor may show several pages when a long document crosses page boundaries.
                  </p>
                  <p className="prose-muted">
                    Export permissions depend on the active plan and the current quota contract. The Free allowance can be used without sign-up, but previews and exports are subject to daily and monthly limits, including a limit on the number of pages in one export. Those allowances count actual exported pages, and PDF and PNG downloads share the same page allowance rather than creating separate allowances for each format. The quota information displayed in the editor is the most direct guide to what remains available during use.
                  </p>
                  <p className="prose-muted">
                    If a document is too long for one export, shorten it or split the material into separate exports rather than changing the wording. If you have reached a daily or monthly limit, the editor explains when it resets and whether another plan has a higher allowance. Pro adds more styles, higher output quality, and larger quotas, but it is not unlimited either. Review the current pricing and quota details for the exact limits in force at the time of use. No free generator promise overrides those stated conditions.
                  </p>
                </div>
              </section>

              <section className="section copy-card-section">
                <div className="copy-stack-block">
                  <h2>Try it in the editor</h2>
                  <p className="prose-muted">
                    Use the editor directly above to test the complete workflow. Begin with a short paragraph so you can see every setting clearly. Paste English or Hindi text into the input, select the language when needed, and choose an available handwriting style. Next, pick lined, blank, or grid paper, then adjust the font size, margin, line spacing, ink colour, and natural variation controls as required. Select Live Preview and inspect the complete page before exporting.
                  </p>
                  <p className="prose-muted">
                    For a quick test, try: “Review the chapter on Monday. Ask about the two unclear questions. Finish the summary before dinner.” Compare it with a Hindi paragraph in Devanagari, switch the paper style, and check whether every line remains easy to read. The text does not change when you change the appearance; only the rendering does. If the preview is correct, choose Download PDF or Download PNG. If it is not, return to the editor, revise the layout settings, and preview again within the current allowance.
                  </p>
                  <p className="prose-muted">
                    This text to handwriting generator is designed to keep the conversion step straightforward: paste the content, choose a style and paper, preview the result, and export the file format you need. It is useful for personal notes, assignments you have written yourself, study materials, reminders, and clearly labelled creative documents. The free handwriting generator requires no sign-up for the initial Free workflow, subject to the actual quotas displayed by the product. Once you are comfortable with the preview, you can continue to the format that best fits your intended use.
                  </p>
                </div>
              </section>

              <section className="section copy-card-section">
                <h2>FAQ</h2>
                <div className="home-faq-list">
                  {page.faq.map((item) => (
                    <div
                      className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item"
                      key={item.question}
                    >
                      <h3 className="q">{item.question}</h3>
                      <p className="muted">{item.answer}</p>
                    </div>
                  ))}
                </div>
                <div className="btn-row">
                  <Link className="btn btn-primary" to={page.cta.href}>
                    {page.cta.label}
                  </Link>
                </div>
              </section>
            </div>
          </>
        ) : (
          <>
            {page.sections.map((section) => (
              <section className="section copy-card-section" key={section.heading}>
                <div className="copy-stack-block">
                  <h2>{section.heading}</h2>
                  <p className="prose-muted">{section.body}</p>
                </div>
              </section>
            ))}

            <section className="section copy-card-section">
              <h2>Frequently asked questions</h2>
          <div className="home-faq-list">
            {page.faq.map((item) => (
              <div
                className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item"
                key={item.question}
              >
                <h3 className="q">{item.question}</h3>
                <p className="muted">{item.answer}</p>
              </div>
            ))}
          </div>
              <div className="btn-row">
                <Link className="btn btn-primary" to={page.cta.href}>
                  {page.cta.label}
                </Link>
              </div>
            </section>

            <section className="section copy-card-section">
              <div className="copy-card copy-card--sheet copy-card--inset cta-inset">
                <h2>{page.cta.heading}</h2>
                <p className="prose-muted">{page.cta.body}</p>
                <div className="btn-row">
                  <Link className="btn btn-primary" to={page.cta.href}>
                    {page.cta.label}
                  </Link>
                </div>
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
