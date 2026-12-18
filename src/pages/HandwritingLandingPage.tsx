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

        {page.slug === "free-handwriting-generator" ? (
          <>
            <p className="landing-editor-hint">Paste your text, choose a style and paper, then preview and export.</p>
            <Editor />
            <div className="free-generator-answer">
              <section className="section copy-card-section">
                <div className="copy-stack-block">
                  <h2>What a handwriting generator produces here</h2>
                  <p className="prose-muted">
                    This handwriting generator turns the exact text you paste into a complete A4 page set in a licensed handwriting-style font. It preserves your wording and paragraph breaks while arranging the result on lined, blank, or grid paper. The output is typographic rather than a scan of human writing.
                  </p>
                </div>
              </section>

              <section className="section copy-card-section">
                <div className="copy-stack-block">
                  <h2>Try it: three lines of notes</h2>
                  <p className="prose-muted">
                    Paste these lines into the editor: “Review the chapter on Monday. Ask about the two unclear questions. Finish the summary before dinner.” The preview keeps all three lines and shows how a realistic handwriting generator changes their appearance without changing the text.
                  </p>
                </div>
              </section>

              <section className="section copy-card-section">
                <div className="copy-stack-block">
                  <h2>Choose style, paper, ink</h2>
                  <p className="prose-muted">
                    Choose a handwriting style, lined, blank, or grid paper, and blue, black, or navy ink. Adjust margins, line spacing, and font size, then compare the result in the live preview. These controls shape the page while preserving the source text.
                  </p>
                </div>
              </section>

              <section className="section copy-card-section">
                <div className="copy-stack-block">
                  <h2>Export PDF or PNG</h2>
                  <p className="prose-muted">
                    When the preview looks right, download the page as PDF for printing or document use, or as PNG for images and presentations. This ai handwriting generator does not write the notes for you and does not clone an individual’s handwriting; it renders the text you supply using selectable styles.
                  </p>
                </div>
              </section>

              <section className="section copy-card-section">
                <div className="copy-stack-block">
                  <h2>What it does not do</h2>
                  <p className="prose-muted">
                    It does not generate new note content, translate or rewrite your text, create a custom font from a handwriting sample, or reproduce a person’s signature. It also does not add prices or change your existing plan limits and download conditions.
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
