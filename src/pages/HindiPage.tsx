import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Seo } from "@/components/Seo";
import { HINDI_FAQ } from "@/content/faq";
import { hindiPageJsonLd } from "@/lib/schema";
import { LANDING_PAGES } from "../../shared/landing-pages.ts";

export function HindiPage() {
  return (
    <>
      <Seo path="/hindi" jsonLd={hindiPageJsonLd()} />
      <Header />
      <main id="main" className="page-wrap">
        <div className="hero-block">
          <h1 className="display-md">Hindi Text to Handwriting Converter</h1>
          <p className="lede">
            Type or paste Hindi text in Devanagari, turn it into a handwriting-style page, and export it as a PDF or
            image. This page explains how hindi handwriting works in Niblume; the same editor also handles English.
          </p>
          <div className="btn-row" style={{ marginTop: "1rem" }}>
            <Link className="btn btn-primary" to="/#editor?lang=hi">
              Open the editor in Hindi
            </Link>
          </div>
        </div>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Hindi handwriting conversion (tool first, ready to use)</h2>
            <p className="prose-muted">
              Direct answer: Hindi handwriting conversion requires no software installation. The button below takes you
              into this site’s own{" "}
              <Link to="/">text to handwriting converter</Link>{" "}
              editor and switches the input to Hindi (Devanagari) automatically. Paste or type your Hindi text, choose a
              Devanagari handwriting style, paper, and ink colour, watch the live preview, and export once it looks
              right. This hindi handwriting converter is the same tool as the English converter, and switching language
              never loses the text you have already entered, so the same page can mix English and Hindi.
            </p>
            <div className="btn-row">
              <Link className="btn btn-primary" to="/#editor?lang=hi">
                Convert Hindi handwriting: open the editor
              </Link>
            </div>
            <p className="prose-muted">
              This kind of tool goes by many names in search: hindi handwriting, hindi text to handwriting, hindi
              handwriting converter. They all mean the same thing — arranging the Devanagari text you type into one
              printable page that looks handwritten. Whichever term you arrive from, the button above is the shortest
              path.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Devanagari fonts and ink colours</h2>
            <p className="prose-muted">
              Devanagari has matras and conjuncts that require dedicated glyph shaping, so Hindi text is offered only
              from fonts that cover Devanagari: kalam (Kavya Devanagari), dekko (Patra Devanagari), tillana (Baithak
              Cursive, which also covers the Latin alphabet), and amita (Mela Script). Handwriting styles that cover
              only the Latin alphabet cannot render Devanagari correctly, so they are never applied to Hindi pages. Ink
              comes in the blue, black, and navy presets, and the preview updates the moment you switch. Every font is a
              licensed font (SIL OFL 1.1); the full catalogue is on the <Link to="/handwriting-styles">handwriting styles</Link> page.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Lined and grid sheet styles</h2>
            <p className="prose-muted">
              Paper is fixed at A4 (210 × 297 mm) and comes in three sheet styles: lined, blank, and grid. Lined paper
              suits Hindi homework, dictation, and handwriting practice; grid paper suits lists, study plans, and
              chart-style notes; blank paper suits short sentences, messages, and things you will pin up. Changing the
              paper swaps the background only, never the words; margins, line spacing, and font size can all be adjusted
              before export and are reflected in the preview immediately.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Real example: text before and after conversion</h2>
            <p className="prose-muted">
              Before conversion, what you paste into the editor is Devanagari in a screen font, for example: “मैं हिंदी
              में लिखना सीख रहा हूँ।” (I am learning to write in Hindi.) After conversion, the same sentence is written
              on the lined sheet in the kalam (Kavya Devanagari) handwriting style: blue ink, a margin on the left, and
              even line spacing — it reads like a neat page of Hindi handwriting homework. Matras, word order, and
              paragraphing match the original word for word; what changes is how the whole page is presented, not a
              single character. Paste a passage from your own real Hindi notes into the editor and you will get the same
              side-by-side result.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Steps to download a PDF or PNG</h2>
            <p className="prose-muted">From text to a downloadable file takes four steps:</p>
            <ol className="list-plain">
              <li>Open the editor, switch to Hindi, and paste or type your Hindi (Devanagari) text.</li>
              <li>Choose a Devanagari handwriting style, a sheet style (lined, blank, or grid), and an ink colour.</li>
              <li>Check the live preview and adjust the font size, line spacing, and margins as needed.</li>
              <li>Choose Download PDF or Download PNG. The file is generated directly in your browser.</li>
            </ol>
            <p className="prose-muted">
              PDF suits printing or sending at A4 size; PNG suits pasting into documents, slides, or messages. Before
              exporting, read{" "}
              <Link to="/acceptable-use">Acceptable Use</Link>.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <h2>Frequently asked questions about Hindi</h2>
          <div className="home-faq-list">
            {HINDI_FAQ.map((item) => (
              <div className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item" key={item.id}>
                <h3 className="q">{item.question}</h3>
                <p className="muted">{item.answer}</p>
              </div>
            ))}
          </div>
          <div className="btn-row">
            <Link className="btn btn-primary" to="/#editor?lang=hi">
              Open the editor in Hindi
            </Link>
          </div>
        </section>
        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>同一转换器的其他搜索名称</h2>
            <p className="prose-muted">
              下面的指南各自解释一个常见搜索词，例如 handwriting generator、handwriting converter、text to
              handwriting generator。它们指的都是同一个工具：在首页编辑器里粘贴文字、预览手写风格页面并导出
              PDF/PNG，印地语（Devanagari）可直接在编辑器中切换。每篇指南都会链接回首页工具。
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
      </main>
      <Footer />
    </>
  );
}
