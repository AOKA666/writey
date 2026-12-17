import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Seo } from "@/components/Seo";
import { configuredSiteUrl } from "@/content/site";
import { buildWebPageJsonLd } from "../../shared/jsonld.ts";
import { landingPageBySlug } from "../../shared/landing-pages.ts";

/**
 * Dedicated /pdf-to-handwriting guide. Copy comes from the shared
 * "pdf to handwriting" landing page definition in shared/landing-pages.ts.
 * This component adds a related-guides section (/handwriting-converter and
 * /text-to-handwritten) on top of the shared landing page structure. The
 * page describes a paste-only workflow and never promises PDF upload.
 */
export function PdfToHandwritingPage() {
  const page = landingPageBySlug("pdf-to-handwriting");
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
          <p className="lede">{page.intro}</p>
          <div className="btn-row" style={{ marginTop: "1rem" }}>
            <Link className="btn btn-primary" to={page.cta.href}>
              {page.cta.label}
            </Link>
          </div>
        </div>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Extract first, then paste — no upload</h2>
            <p className="prose-muted">
              Niblume does not accept PDF files. There is no upload input on this page or in the editor: the engine only receives the text you paste. Keep the original wording, because the converter renders the words you supply and does not write or rewrite content for you.
            </p>
          </div>
        </section>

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
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Related guides</h2>
            <p className="prose-muted">
              The <Link to="/handwriting-converter">handwriting converter</Link> guide explains the text-in, page-out conversion in detail, and the{" "}
              <Link to="/text-to-handwritten">text to handwritten</Link> guide covers making existing typed copy look handwritten. Both link back to the{" "}
              <Link to="/#editor">homepage editor</Link>, where the conversion itself happens.
            </p>
            <div className="btn-row">
              <Link className="btn btn-primary" to={page.cta.href}>
                Paste your PDF text in the editor
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
