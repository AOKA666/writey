import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Seo } from "@/components/Seo";
import { configuredSiteUrl } from "@/content/site";
import { buildWebPageJsonLd } from "../../shared/jsonld.ts";
import { LANDING_PAGES, type LandingPageDefinition } from "../../shared/landing-pages.ts";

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

  const isFreeHandwritingGenerator = page.canonicalPath === "/free-handwriting-generator";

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
          {isFreeHandwritingGenerator ? (
            <p className="lede">Paste a few lines and preview a realistic handwriting-style page.</p>
          ) : (
            <p className="lede">{page.intro}</p>
          )}
          <div className="btn-row" style={{ marginTop: "1rem" }}>
            <Link className="btn btn-primary" to={page.cta.href}>
              {page.cta.label}
            </Link>
          </div>
        </div>

        {isFreeHandwritingGenerator ? (
          <div className="free-handwriting-generator-answer">
            <section className="section copy-card-section">
              <div className="copy-stack-block">
                <h2>What a handwriting generator produces here</h2>
                <p className="prose-muted">
                  This handwriting generator turns typed English or Hindi into a complete handwriting-style page, not a single decorative word. The preview keeps your wording while applying a licensed writing style, paper, ink, and page layout. For people searching for a realistic handwriting generator, the result is a consistent typographic approximation; it does not reproduce a specific person’s actual writing.
                </p>
              </div>
            </section>

            <section className="section copy-card-section">
              <div className="copy-stack-block">
                <h2>Try it: three lines of notes</h2>
                <p className="prose-muted">
                  Paste these three lines into the editor: “Chapter 3 review — Light bends as it passes from air into glass. The angle changes, but the path continues. We record the observation and compare it with the diagram.” The same sentences appear in the preview, so this handwriting generator changes only their presentation. It is a typography-based ai handwriting generator, not a model that writes or rewrites your notes.
                </p>
              </div>
            </section>

            <section className="section copy-card-section">
              <div className="copy-stack-block">
                <h2>Choose style, paper, ink</h2>
                <p className="prose-muted">
                  Choose an available handwriting style, then select lined, blank, or grid paper and blue, black, or navy ink. Adjust margins, line spacing, and font size while watching the page preview. These controls let you make the generated page look right for notes, letters, revision materials, or other appropriate uses without changing the source text.
                </p>
              </div>
            </section>

            <section className="section copy-card-section">
              <div className="copy-stack-block">
                <h2>Export PDF or PNG</h2>
                <p className="prose-muted">
                  When the preview looks correct, export the page as PDF for a printable document or PNG for an image. Previewing does not create a file; downloads use the existing plan limits and site-plan pricing contract. The handwriting generator keeps the same wording you entered and produces a page suitable for sharing in the chosen format.
                </p>
              </div>
            </section>

            <section className="section copy-card-section">
              <div className="copy-stack-block">
                <h2>What it does not do</h2>
                <p className="prose-muted">
                  This free handwriting generator does not write original copy, translate your words, scan a photograph, create a font from a sample, or clone anyone’s real handwriting. It also does not make generated pages suitable for impersonation, forgery, or submitting work as physically handwritten when rules require original handwriting. Every exported word comes from your input.
                </p>
              </div>
            </section>

            <section className="section copy-card-section">
              <h2>FAQ</h2>
              <div className="home-faq-list">
                <div className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item">
                  <h3 className="q">Do I need an account to try the handwriting generator?</h3>
                  <p className="muted">No. You can paste text, preview the page, and begin the export workflow as a guest. An account helps keep quota across days.</p>
                </div>
                <div className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item">
                  <h3 className="q">Which languages and formats are supported?</h3>
                  <p className="muted">The editor accepts English and Hindi (Devanagari), and finished pages can be exported as PDF or PNG.</p>
                </div>
                <div className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item">
                  <h3 className="q">Does this ai handwriting generator imitate a real person?</h3>
                  <p className="muted">No. It uses licensed handwriting-style fonts and page-layout logic. It does not clone a signature or reproduce an individual’s handwriting identity.</p>
                </div>
                <div className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item">
                  <h3 className="q">Can I preview before exporting?</h3>
                  <p className="muted">Yes. Check the wording, line breaks, style, paper, and ink in the browser preview before downloading the final file.</p>
                </div>
              </div>
            </section>
          </div>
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
          </>
        )}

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
      </main>
      <Footer />
    </>
  );
}
