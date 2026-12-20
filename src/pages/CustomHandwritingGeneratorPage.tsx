import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Seo } from "@/components/Seo";
import { BRAND_NAME, canonicalOrigin } from "@/content/site";
import { buildWebPageJsonLd } from "../../shared/jsonld.ts";

const PATH = "/custom-handwriting-generator";

const pageJsonLd = buildWebPageJsonLd({
  brand: BRAND_NAME,
  origin: canonicalOrigin(),
  path: PATH,
  name: "Custom Handwriting Generator — Fonts, Ink and Paper | Niblume",
  crumbs: [
    { name: "Home", path: "/" },
    { name: "Custom handwriting generator", path: PATH },
  ],
});

export function CustomHandwritingGeneratorPage() {
  return (
    <>
      <Seo path={PATH} jsonLd={pageJsonLd} />
      <Header />
      <main id="main" className="page-wrap">
        <div className="hero-block">
          <h1 className="display-md">Custom Handwriting Generator</h1>
          <p className="lede">
            A custom handwriting generator lets you decide how the page looks before you export it: pick the handwriting font, set the ink colour, choose lined, blank or grid paper, then download the finished A4 page as a PDF or PNG. The Niblume editor does all of it in your browser, no sign-up needed. If you would rather follow the straight paste-convert-export flow, the <Link to="/handwriting-converter">handwriting converter</Link> page is the dedicated guide.
          </p>
          <div className="btn-row" style={{ marginTop: "1rem" }}>
            <Link className="btn btn-primary" to="/#editor">Open the custom handwriting editor</Link>
            <Link className="btn btn-secondary" to="/">Back to the homepage</Link>
          </div>
        </div>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>How to pick a handwriting font</h2>
            <p className="prose-muted">
              Direct answer: open the style picker in the editor and choose from 23 licensed handwriting-style fonts. Eleven come with the Free plan, including Latin faces such as Oxford Cursive, Drafting Script, Margin Flower, and Window Light, plus Devanagari faces such as Kavya Devanagari for Hindi text. Pro unlocks twelve more, including journal, cursive, signature, and marker looks. Every face is a licensed font (SIL OFL 1.1 or Apache License 2.0), not a clone of any person’s handwriting. Pick a style and the preview re-renders immediately, so you can compare two or three faces on your own text before committing. The full catalogue with specimens is on the{" "}
              <Link to="/handwriting-styles">handwriting styles</Link> page.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>How to adjust the ink colour</h2>
            <p className="prose-muted">
              The editor offers three ink presets: blue, black, and navy. Blue is the classic handwritten blue, black reads like a fine-liner, and navy is a softer iron-gall tone that suits letters and journal pages. Click a swatch and the text in the live preview recolours instantly; the paper background does not change. Ink colour, font, and paper are independent settings, so you can test any combination — for example navy ink on grid paper — and see the exact result before you export.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>How to set the paper style</h2>
            <p className="prose-muted">
              Paper is fixed at A4 (210 × 297 mm) and comes in three styles: lined, blank, and grid. Lined paper suits notes, revision, and diary pages; blank paper suits short messages and things you will pin or post; grid paper suits lists, study plans, and chart-style notes. Changing paper swaps the background only — the words stay exactly as you typed them. You can also adjust the page margins, line spacing, and font size in pixels, and every change is reflected in the preview before you download.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>How to export the page as PDF or PNG</h2>
            <p className="prose-muted">From custom settings to a finished file takes four steps:</p>
            <ol className="list-plain">
              <li>Open the editor and paste or type your English or Hindi (Devanagari) text.</li>
              <li>Choose a handwriting font, a paper style (lined, blank, or grid), and an ink colour.</li>
              <li>Check the live preview and fine-tune the margins, line spacing, and font size.</li>
              <li>Choose Download PDF or Download PNG. The file is generated in your browser, watermark-free on every plan, including for guests.</li>
            </ol>
            <p className="prose-muted">
              The preview itself is free and does not count against export limits; only real downloads do. PDF suits printing or sending at A4 size; PNG suits pasting into documents, slides, or messages. Before exporting, read <Link to="/acceptable-use">Acceptable Use</Link> so the page is used appropriately.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>What “custom” includes — and what it does not</h2>
            <p className="prose-muted">
              Custom means you control the typography: font, ink, paper, margins, spacing, and page size. It does not mean the tool writes content for you, clones a real person’s handwriting, or generates AI text — every word on the exported page comes from what you typed. That keeps the output predictable and honest: change the presentation, keep the content.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-card copy-card--sheet copy-card--inset cta-inset">
            <h2>Generate your custom handwriting page</h2>
            <p className="prose-muted">
              Open the editor, pick a font, ink, and paper, and export a watermark-free PDF or PNG in your browser. You can start without an account.
            </p>
            <div className="btn-row">
              <Link className="btn btn-primary" to="/#editor">Open the editor</Link>
              <Link className="btn btn-secondary" to="/">Back to the text to handwriting converter</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
