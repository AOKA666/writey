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
          <h1 className="display-md">Hindi Text to Handwriting Converter</h1>
          <p className="lede">
            Type or paste Hindi text in Devanagari, turn it into a handwriting-style page, and export it as a PDF or
            image. This page explains how Hindi handwriting works in Niblume; the same editor also handles English.
          </p>
          <div className="btn-row" style={{ marginTop: "1rem" }}>
            <Link className="btn btn-primary" to="/#editor?lang=hi">
              Open the editor in Hindi
            </Link>
          </div>
        </div>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Hindi handwriting styles and how the fonts differ</h2>
            <p className="prose-muted">
              Hindi handwriting here is not a plain print font dropped onto the page. Devanagari needs its own shaped
              faces for matras and conjuncts, so Hindi text picks from the Devanagari-capable set: Kavya Devanagari and
              Patra Devanagari on Free, Baithak Cursive for one hand that covers Latin and Devanagari together, and
              Mela Script as a Pro Devanagari style. The Latin-only handwriting styles cannot render Devanagari
              correctly and stay reserved for English. All specimen faces are licensed (SIL OFL 1.1). Browse every face
              with its licence on our{" "}
              <Link to="/handwriting-styles">handwriting styles</Link> page. For English, the same editor works as
              a{" "}
              <Link to="/">text to handwriting</Link> tool, and the{" "}
              <Link to="/">text to handwriting converter</Link> home page is where you start typing.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Typing Devanagari and a real example</h2>
            <p className="prose-muted">
              Paste or type Devanagari directly into the editor — the Hindi input placeholder reads “यहाँ हिंदी
              (देवनागरी) में लिखें या चिपकाएँ।”. A real example: paste the sentence “मैं हिंदी में लिखना सीख रहा हूँ।”
              and the converter keeps your words, word order, matras, and paragraph breaks exactly as typed, then sets
              them in the handwriting style you choose. You can preview without an account, within Free limits, and
              switch between English and Hindi in the same editor without losing your text.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Where Hindi handwriting helps: homework, notes, and more</h2>
            <p className="prose-muted">
              Use Hindi pages for homework practice, revision notes, personal notes, letters, journals, accessibility
              needs, and teacher or classroom examples. Do not use exports to pass work off as handwritten where the
              rules of a course, exam, or workplace forbid it. Read{" "}
              <Link to="/acceptable-use">Acceptable Use</Link> before you export.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Hindi handwriting, before and after</h2>
            <p className="prose-muted">
              Before: a block of typed Devanagari in a screen font, flat and uniform. After: the same words set in a
              Hindi handwriting style such as Kavya Devanagari, on lined paper with blue ink and comfortable line
              spacing, so the page reads like neat handwritten homework. The preview shows the exact page you will
              download before you commit to a file. This is typography with licensed handwriting-style faces — not a
              scan of anyone’s real handwriting and not handwriting cloning.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Export settings for Hindi pages</h2>
            <p className="prose-muted">
              In the editor, choose lined, blank, or grid paper, then adjust font size, line spacing, margins, and ink
              colour (blue, black, or navy) until the preview looks right. Export a watermark-free PDF when the page
              has to print at a predictable size, or a PNG image when you want to paste it into a document or message.
              Guest and Free exports are watermark-free, and previews cost nothing — only pages you actually download
              are counted.
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <h2>Common questions</h2>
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
      </main>
      <Footer />
    </>
  );
}
