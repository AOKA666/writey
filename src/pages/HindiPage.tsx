import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Seo } from "@/components/Seo";
import { HINDI_FAQ } from "@/content/faq";
import { hindiPageJsonLd } from "@/lib/schema";

export function HindiPage() {
  return (
    <>
      <Seo path="/hindi" jsonLd={hindiPageJsonLd()} />
      <Header />
      <main id="main" className="page-wrap">
        <div className="hero-block">
          <h1 className="display-md">Convert Hindi text to handwriting</h1>
          <p className="lede">
            Type or paste Hindi in Devanagari, preview a handwriting-style page, and export PDF or PNG. This page explains Hindi support in the same Niblume editor.
          </p>
          <div className="btn-row" style={{ marginTop: "1rem" }}>
            <Link className="btn btn-primary" to="/#editor?lang=hi">
              Open the editor in Hindi
            </Link>
            <Link className="btn btn-secondary" to="/#editor?lang=hi">
              Download PDF
            </Link>
            <Link className="btn btn-secondary" to="/#editor?lang=hi">
              Download PNG
            </Link>
          </div>
          <p className="muted hero-note">
            This is a language support page, not a second homepage and not a verified primary keyword landing page.
          </p>
        </div>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Devanagari support</h2>
            <p className="prose-muted">
              Niblume can preview and export Hindi text written in Devanagari. The handwriting style should look handwritten, not like a plain print font dropped onto the page. English remains available in the same editor.
            </p>
            <p className="prose-muted">
              Specimen fonts are licensed under SIL OFL 1.1. Devanagari quality is still a limitation of these specimens. Do not treat Hindi first-class commercial fonts as already delivered, and do not treat handwriting cloning as supported.
            </p>
          </div>
          <div className="copy-stack-grid">
            <div>
              <h2>Preview Hindi pages</h2>
              <p className="prose-muted">
                Paste or type Hindi in this online editor, choose a handwriting style and paper, and preview the page before you download a PDF or PNG. You can start without an account, within Free limits.
              </p>
            </div>
            <div>
              <h2>Export PDF or PNG</h2>
              <p className="prose-muted">
                When the preview looks right, download a watermark-free PDF or PNG from this online editor, including as a guest. Pro also uses higher export quality.
              </p>
            </div>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-grid">
            <div>
              <h2>Use the same editor for English</h2>
              <p className="prose-muted">
                You do not need a separate product for English. Switch the language control in the editor to move between English and Hindi.
              </p>
            </div>
            <div>
              <h2>Appropriate uses</h2>
              <p className="prose-muted">
                Use Hindi or English pages for personal notes, revision, letters, journals, accessibility needs, and classroom examples. Do not use exports for academic dishonesty. Read{" "}
                <Link to="/acceptable-use">Acceptable Use</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="section copy-card-section">
          <h2>Hindi questions</h2>
          <div className="home-faq-list">
            {HINDI_FAQ.map((item) => (
              <div className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item" key={item.id}>
                <h3 className="q">{item.question}</h3>
                <p className="muted">{item.answer}</p>
              </div>
            ))}
          </div>
          <p className="muted" style={{ marginTop: "1rem" }}>
            The same editor is the <Link to="/">text to handwriting</Link> homepage — one{" "}
            <Link to="/">text to handwriting converter</Link> for both English and Hindi.
          </p>
          <div className="btn-row">
            <Link className="btn btn-primary" to="/#editor?lang=hi">
              Open the editor in Hindi
            </Link>
            <Link className="btn btn-secondary" to="/pricing">
              See pricing
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
