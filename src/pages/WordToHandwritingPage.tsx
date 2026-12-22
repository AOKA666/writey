import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Seo } from "@/components/Seo";
import { configuredSiteUrl } from "@/content/site";
import { buildWebPageJsonLd } from "../../shared/jsonld.ts";

/**
 * Dedicated /word-to-handwriting guide. The page explains the paste-only
 * path from a document's body text to a handwritten paper page: copy the
 * text, paste it into the homepage editor, choose a style and paper,
 * preview it, and export PDF or PNG. It never promises a file-upload
 * input; .docx and other files are not accepted.
 */
export function WordToHandwritingPage() {
  const jsonLd = buildWebPageJsonLd({
    brand: "Niblume",
    origin: configuredSiteUrl(),
    path: "/word-to-handwriting",
    name: "Word to Handwriting — Paste Document Text and Export PDF | Niblume",
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Word to Handwriting from Pasted Text", path: "/word-to-handwriting" },
    ],
  });

  return (
    <>
      <Seo path="/word-to-handwriting" jsonLd={jsonLd} />
      <Header />
      <main id="main" className="page-wrap">
        <div className="hero-block">
          <h1 className="display-md">Word to Handwriting from Pasted Text</h1>
          <p className="lede">
            Turn the body text of your document into a handwritten paper page: copy the wording, paste it into the
            editor, choose a handwriting style and paper, preview the page, and export it as PDF or PNG.
          </p>
          <div className="btn-row" style={{ marginTop: "1rem" }}>
            <Link className="btn btn-primary" to="/#editor">
              Paste your text in the editor
            </Link>
          </div>
        </div>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Copy the text, not the file</h2>
            <p className="prose-muted">
              Niblume does not accept document files. There is no upload input for .docx or any other format: the
              engine only receives the text you paste. Open your document, select the body text you want on the
              handwritten page, and copy it — the wording is what carries over, one page at a time. Images, tables,
              and comments inside the document are not converted, and the editor never writes or rewrites content
              for you.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Step 1: Copy the body text of your document</h2>
            <p className="prose-muted">
              Select the paragraphs you want on the handwritten page and copy them. Keep the punctuation and
              paragraph breaks you want to see on the finished sheet — the converter renders the words exactly as
              you supply them.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Step 2: Paste it into the editor</h2>
            <p className="prose-muted">
              Open the <Link to="/#editor">homepage text to handwriting editor</Link> and paste the copied text in
              one go. The editor accepts pasted English and Hindi text, so a document in either language can become
              a handwritten page without retyping.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Step 3: Choose the handwriting style and paper</h2>
            <p className="prose-muted">
              Pick a handwriting style, then choose lined, blank, or grid paper. Adjust the ink colour, margins, and
              line spacing until the page looks the way you want; every change is reflected in the live preview.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Step 4: Preview and export PDF or PNG</h2>
            <p className="prose-muted">
              Read the preview to catch missing words or awkward line breaks, then export the finished handwritten
              page as a PDF for printing and fixed-size documents, or as a PNG for slides, images, and messages.
            </p>
            <div className="btn-row">
              <Link className="btn btn-primary" to="/#editor">
                Paste your text in the editor
              </Link>
            </div>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Related guides</h2>
            <p className="prose-muted">
              If your text starts inside a PDF, the <Link to="/pdf-to-handwriting">pdf to handwriting</Link> guide
              explains how to extract it first and paste it afterwards. The{" "}
              <Link to="/text-to-handwritten">text to handwritten</Link> guide covers making existing typed copy
              look handwritten in more detail. Both link back to the <Link to="/#editor">homepage editor</Link>,
              where the conversion itself happens.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
