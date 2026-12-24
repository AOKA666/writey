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
            <h2>Hindi text to handwriting editor</h2>
            <p className="prose-muted">
              The shortest path from hindi handwriting to a finished page runs through the on-site Niblume editor, in
              four steps: paste your Hindi (Devanagari) text into the editor, choose a Devanagari handwriting style,
              check the live preview of the full page, and export it as a PDF or PNG. Nothing is installed, no account
              is needed to start, and the text you paste is rendered exactly as written — the editor arranges the page,
              it never rewrites a word.
            </p>
            <div className="btn-row">
              <Link className="btn btn-primary" to="/#editor?lang=hi">
                Open the editor in Hindi
              </Link>
            </div>
            <p className="prose-muted">
              Every button on this page opens the editor on this same site with the language already set to Hindi, so
              you land straight in the input field. If a search result described a different tool — a font swap, a
              single-line image maker — this editor is the full-page version: paper, margins, line spacing, ink, and
              pagination are all part of the same conversion.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Devanagari styles available today</h2>
            <p className="prose-muted">
              Devanagari cannot be faked with a Latin-only handwriting face: matras hang above and below the
              shirorekha (the connecting headline), and conjuncts need dedicated glyph shaping. That is why Hindi text
              is offered only from the styles that actually cover the script today: kalam (Kavya Devanagari), dekko
              (Patra Devanagari), tillana (Baithak Cursive, which also covers the Latin alphabet), and amita (Mela
              Script). Handwriting styles that cover only the Latin alphabet are never applied to Hindi pages, so you
              will never see missing boxes or broken matras in a Hindi preview.
            </p>
            <p className="prose-muted">
              All four faces are licensed fonts (SIL OFL 1.1), self-hosted by the site, and switching between them
              re-renders the Hindi preview immediately. Try two or three on the same paragraph before you export — the
              styles differ most in slant, stroke weight, and how tightly they draw the headline. The full catalogue,
              with specimens for both scripts, is on the <Link to="/handwriting-styles">handwriting styles</Link> page.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Real example: Hindi assignment, before and after</h2>
            <p className="prose-muted">
              Take a short Hindi assignment heading and first line as it exists before conversion — plain Devanagari in
              a screen font, exactly what you would paste into the editor:
            </p>
            <p className="prose-muted">
              “गृहकार्य — पाठ ३: जल ही जीवन है। जल हमारे जीवन का आधार है, इसलिए हर बूँद का सम्मान करना चाहिए।”
            </p>
            <p className="prose-muted">
              After conversion, the same two sentences appear on a lined A4 sheet in the kalam (Kavya Devanagari)
              handwriting style: blue ink, a margin on the left, even line spacing, and the गृहकार्य heading standing
              alone at the top. Every matra stays attached to its letter, the conjuncts (कृ, ३) keep their shaped
              forms, and word order and punctuation match the pasted text line for line. What changed is the
              presentation of the page — paper, style, spacing — not a single character. Paste a passage from your own
              real Hindi homework or notes into the editor and you get the same side-by-side result in your browser.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Paste Devanagari text the right way (matras, conjuncts)</h2>
            <p className="prose-muted">
              Hindi handwriting output is only as good as the Devanagari you paste in. Three things matter. First,
              paste real Devanagari characters, not Romanized Hindi (मेरा नाम, not “mera naam”) — the handwriting
              styles draw Devanagari glyphs and have no Latin-lookalike substitution for them. Second, keep the matras
              exactly as typed: ा ि ी ु ू े ै ो ौ, the anusvara ं, visarga ः, and chandrabindu ँ are attached to
              their consonants automatically by the font shaping, so never delete or reorder them. Third, leave
              conjuncts alone — क्ष, त्र, ज्ञ, श्र and similar clusters are rendered as their proper single shaped
              forms; you do not need to insert a visible halant or split them.
            </p>
            <p className="prose-muted">
              Punctuation, paragraph breaks, and line order are kept as pasted, and switching the editor between
              English and Hindi never discards the text already entered, so one page can mix both scripts. If a matra
              looks wrong in the preview, the source text almost always carries the same problem — fix it in the input
              field and the page re-renders immediately.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Paper, ink and margins for Hindi pages</h2>
            <p className="prose-muted">
              Hindi pages are laid out on A4 (210 × 297 mm) in three sheet styles. Lined paper suits homework,
              dictation, and handwriting practice — the rules guide the shirorekha and keep matras from colliding with
              the line below. Grid paper suits lists, study plans, and chart-style notes. Blank paper suits short
              sentences, messages, and things you will pin up. Changing the sheet swaps the background only; the words
              are never touched.
            </p>
            <p className="prose-muted">
              Ink comes in blue, black, and navy presets. Because Devanagari stacks matras above and below the
              headline, slightly wider line spacing and font size than you would use for English often reads better —
              both are adjustable in pixels, along with the page margins, and every change is reflected in the live
              preview before you export. A comfortable starting point for Hindi homework is lined paper, blue ink, and
              the default margin with one step of extra line spacing.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <h2>Hindi-specific FAQ</h2>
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
            <h2>Download PDF or PNG</h2>
            <p className="prose-muted">
              From pasted Devanagari to a downloadable file takes four steps:
            </p>
            <ol className="list-plain">
              <li>Open the editor, switch to Hindi, and paste or type your Hindi (Devanagari) text.</li>
              <li>Choose a Devanagari handwriting style, a sheet style (lined, blank, or grid), and an ink colour.</li>
              <li>Check the live preview and adjust the font size, line spacing, and margins as needed.</li>
              <li>Choose Download PDF or Download PNG. The file is generated directly in your browser.</li>
            </ol>
            <p className="prose-muted">
              PDF suits printing or sending a Hindi page at A4 size; PNG suits pasting it into documents, slides, or
              messages. Before exporting, read{" "}
              <Link to="/acceptable-use">Acceptable Use</Link> so the page is used appropriately.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Other names for this converter</h2>
            <p className="prose-muted">
              The guides below each explain a common search term — such as handwriting generator, handwriting converter,
              or text to handwriting generator. They all refer to the same browser-based editor: paste your text,
              preview a handwriting-style page, and export PDF or PNG, with Hindi (Devanagari) selectable right inside
              the editor. Each guide links back to the homepage tool.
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
