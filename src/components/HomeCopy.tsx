import { HOME_FAQ } from "../content/faq";
import { OutputComparison } from "./OutputComparison";

export function HomeHero() {
  return (
    <div className="hero-block home-hero">
      <h1 className="display-md">Text to Handwriting Converter</h1>
      <p className="lede">Use this text to handwriting converter to turn English or Hindi text into handwritten notes. Download a watermark-free PDF or PNG without signing in.</p>
    </div>
  );
}

export function HomeSteps() {
  return (
    <>
    <OutputComparison />
    <section className="section copy-card-section" id="converter-accepts-export">
      <h2>How to convert text to handwriting</h2>
      <p className="prose-muted">A text to handwritten converter is especially useful for turning typed assignments, notes, and letters into natural-looking pages. You can also use handwriting typing to prepare a clean draft before choosing the final style.</p>
      <div className="copy-cards">
        <div className="copy-card copy-card--sheet">
          <h3>1. Type or paste your notes</h3>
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
    <HandwritingExamples />
    <WritingTips />
    </>
  );
}

const examples = [
  {
    title: "Revision notes",
    caption: "Drafting Script · Blue ink · Lined",
    paper: "ruled",
    sample: "Light and shade\nMove the lamp closer.\nWhat happens to the shadow?",
    tip: "Turn each heading into a question and leave a blank line beneath it. Print the sheet and fill in the answers from memory. A simple, upright style keeps similar letters easy to tell apart.",
  },
  {
    title: "A thank-you letter",
    caption: "Oxford Cursive · Black ink · Blank",
    paper: "plain",
    sample: "Dear Asha,\nThe jasmine you gave me\nopened this morning.",
    tip: "Use blank paper for a short letter or a note to tuck inside a gift. Give the greeting a line of its own and leave room at the bottom to sign the printed copy by hand.",
  },
  {
    title: "A study timetable",
    caption: "Margin Flower · Navy ink · Grid",
    paper: "squared",
    sample: "Monday, 12 May\n09:15   Biology review\n10:30   Practice questions",
    tip: "Put the time first on each line. Grid paper gives you a guide for adding check marks after printing. For a weekly plan, start each day with a heading instead of trying to paste a spreadsheet.",
  },
  {
    title: "Hindi reading practice",
    caption: "Kavya Devanagari · Blue ink · Lined",
    paper: "hindi",
    sample: "आज की कहानी\nसुबह खिड़की के पास एक चिड़िया आई।\nवह क्या ढूँढ़ रही थी?",
    tip: "Pair a short passage with a question for learners to answer aloud. Check the vowel marks in words such as चिड़िया before printing. If they touch the row above, increase the line spacing.",
  },
];

function HandwritingExamples() {
  return (
    <section className="section copy-card-section" id="handwriting-examples">
      <h2>Four handwriting styles to try with your own text</h2>
      <p className="prose-muted">Use these samples as starting points. The same sentence can look like a notebook entry or a personal letter just by changing the font, paper and ink. This handwriting converter makes it easy to compare the result before you download your handwritten text. Browse <a href="/handwriting-styles">all 23 styles</a> to compare the full collection.</p>
      <div className="copy-cards">
        {examples.map(({ title, caption, paper, sample, tip }) => (
          <article className="copy-card copy-card--sheet" key={paper}>
            <h3>{title}</h3>
            <figure className="note-specimen">
              <div className={`note-paper ${paper}`} lang={paper === "hindi" ? "hi" : "en"}>{sample}</div>
              <figcaption>{caption}</figcaption>
            </figure>
            <p>{tip}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function WritingTips() {
  return (
    <section className="section copy-card-section" id="printing-tips">
      <h2>How to make handwritten notes easier to read</h2>
      <div className="copy-stack-block">
        <h3>Test a difficult line before styling the whole page</h3>
        <p>Try “Meet Jill in Room 101 at 11:15.” If the ones look like lowercase letters, switch to a more open style. For a diary entry, test a full paragraph instead. Look at the tails of g, p and y where they meet the next line. You can <a href="/handwriting-font-generator">compare letter shapes</a> without changing your wording.</p>
        <h3>Match the language to the font</h3>
        <p>For English, compare a connected cursive style with a printed hand. For <a href="/hindi">Hindi handwriting</a>, paste Devanagari text directly rather than typing Hindi words in Latin letters. Changing the style changes the appearance of the letters, not the language of your text.</p>
        <h3>Fix awkward breaks before shrinking the text</h3>
        <p>If each line ends halfway across the page, check the source text. A PDF often adds a hard return at the end of every printed line. Remove those breaks inside paragraphs, but keep the blank lines between topics. Then <a href="/custom-handwriting-generator">adjust margins and spacing</a> to leave room for annotations.</p>
        <h3>Check the print size</h3>
        <p>Open the PDF at actual size and check the smallest words. If you plan to punch holes for a binder, print one test sheet and check the left margin. For a worksheet, leave enough space for someone to write an answer in their own hand.</p>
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
          <details className="copy-card copy-card--sheet copy-card--inset faq-item" key={id}>
            <summary>{question}</summary>
            <p className="muted">{answer}</p>
          </details>
        ))}
      </div>
      <div className="btn-row">
        <a className="btn btn-primary" href="#editor">Back to the editor</a>
        <a className="btn btn-secondary" href="/faq">See all questions</a>
      </div>
    </section>
  );
}
