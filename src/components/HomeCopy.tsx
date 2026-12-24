import { HOME_FAQ } from "../content/faq";

export function HomeHero() {
  return (
    <div className="hero-block home-hero">
      <h1 className="display-md">Text to Handwriting Converter</h1>
      <p className="lede">Turn English or Hindi text into handwritten notes. Download a watermark-free PDF or PNG without signing in.</p>
    </div>
  );
}

export function HomeSteps() {
  return (
    <section className="section copy-card-section" id="converter-accepts-export">
      <h2>How to make a handwritten page</h2>
      <div className="copy-cards">
        <div className="copy-card copy-card--sheet">
          <h3>1. Paste your notes</h3>
          <p>Starting with a <a href="/word-to-handwriting">Word document</a> or <a href="/pdf-to-handwriting">PDF</a>? Copy the text into the editor rather than uploading the file.</p>
        </div>
        <div className="copy-card copy-card--sheet">
          <h3>2. Choose a style</h3>
          <p>Compare <a href="/handwriting-styles">handwriting samples</a> using a sentence from your notes. For <a href="/hindi">Hindi text</a>, choose a Devanagari font and check the vowel marks.</p>
        </div>
        <div className="copy-card copy-card--sheet">
          <h3>3. Check the page breaks</h3>
          <p>If a few lines spill onto a new page, reduce the line spacing. Choose PDF for printing multiple pages or PNG for sharing a page as an image.</p>
        </div>
      </div>
    </section>
  );
}

export function HomeQuestions() {
  return (
    <section className="section copy-card-section" id="faq">
      <h2>Frequently asked questions</h2>
      <div className="home-faq-list">
        {HOME_FAQ.map(({ id, question, answer }) => (
          <div className="copy-card copy-card--sheet copy-card--inset faq-item" key={id}>
            <h3 className="q">{question}</h3>
            <p className="muted">{answer}</p>
          </div>
        ))}
      </div>
      <div className="btn-row">
        <a className="btn btn-primary" href="#editor">Back to the editor</a>
        <a className="btn btn-secondary" href="/faq">See all questions</a>
      </div>
    </section>
  );
}
