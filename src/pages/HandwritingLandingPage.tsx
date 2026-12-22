import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Seo } from "@/components/Seo";
import { configuredSiteUrl } from "@/content/site";
import { buildWebPageJsonLd } from "../../shared/jsonld.ts";
import { LANDING_PAGES, type LandingPageDefinition } from "../../shared/landing-pages.ts";
import { Editor } from "@/components/Editor";

/** Widened once so the template reads plain sections/FAQ arrays instead of const tuples. */
const LANDING_PAGE_LIST: readonly LandingPageDefinition[] = LANDING_PAGES;

/**
 * Reusable search landing page template. Titles, descriptions, H1s, intros,
 * sections, FAQs, and the homepage tool CTA all come from the shared nine-page
 * definition in shared/landing-pages.ts, so one implementation renders nine
 * unique, indexable pages that each link back to the homepage editor (/#editor).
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
          <p className="lede hero-note">{page.intro}</p>
          <div className="btn-row" style={{ marginTop: "1rem" }}>
            <Link className="btn btn-primary" to={page.cta.href}>
              {page.cta.label}
            </Link>
          </div>
        </div>

        {page.slug === "handwriting-converter" ? (
          <p className="landing-editor-hint">
            Paste English or Hindi text into the homepage editor, choose a handwriting style, paper, and ink, then preview and export PDF or PNG.
          </p>
        ) : null}

        {page.slug === "free-handwriting-generator" ? (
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

            {page.slug === "handwriting-converter" || page.slug === "text-to-handwritten" ? (
              <section className="section copy-card-section">
                <div className="copy-stack-block">
                  <h2>Starting from a PDF file?</h2>
                  <p className="prose-muted">
                    This guide starts from text you paste yourself. If your words are already saved as a PDF, the{" "}
                    <Link to="/pdf-to-handwriting">pdf to handwriting</Link> guide covers the same workflow from
                    that starting point: copy the text out of the PDF, paste it into the editor, choose a handwriting
                    style, paper, and ink, then preview and export PDF or PNG.
                  </p>
                </div>
              </section>
            ) : null}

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
