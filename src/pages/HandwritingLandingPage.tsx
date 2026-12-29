import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Seo } from "@/components/Seo";
import { configuredSiteUrl } from "@/content/site";
import { buildWebPageJsonLd } from "../../shared/jsonld.ts";
import { landingPageBySlug } from "../../shared/landing-pages.ts";
import { Editor } from "@/components/Editor";
import { GuideContent } from "@/components/GuideContent";

const HANDWRITING_AI_EDITOR_LINK = "/#editor";

const HANDWRITING_AI_SECTIONS = [
  {
    heading: "AI handwriting versus handwriting fonts",
    body: `Handwriting ai can sound like a system that learns the way a particular person writes, but the behavior here is different: Niblume renders the text you paste with one of its selected handwriting fonts and layout controls. It does not clone a signature, reproduce a school notebook, or imitate a person's exact pen pressure. A handwriting ai generator is therefore best understood as a guided rendering workflow: enter the words, choose a visual style, review the page, and correct any crowded line before export.\n\nA handwriting font is the mechanism that gives each character its shape. The font controls recognizable details such as whether a lowercase a is single-storey, whether words lean, and how capitals differ from body letters. AI-style conversion can help you choose and compare those mechanisms, but this site does not infer your personality or generate unseen handwriting. This distinction matters when you write “text text ai” as a query: a repeated phrase may be an accidental duplication, or it may be an attempt to convert two separate text blocks. Paste the first block, preview it, then add or replace the second block before generating the final page.\n\nFor most visitors, the practical difference is control. A plain font gives you one fixed appearance. A handwriting ai workflow lets you use the same text to test legibility, paper, ink, size, margins, and spacing before committing to a PDF or PNG. The output is a styled document, not a claim that a machine has learned your personal hand.`,
  },
  {
    heading: "How this site renders a selected style",
    body: `The homepage editor starts with editable text and a language setting. Paste English or Hindi, choose a handwriting style, select lined, blank, or grid paper, and adjust the font size, margins, line spacing, ink colour, and natural-variation controls. A handwriting ai generator is not a separate model hidden behind the page: the visible preview and the exported document use the same font family and layout rules.\n\nThe chosen style is applied to the characters as they are laid out on an A4 page. Natural variation can introduce controlled differences in tilt, apparent pressure, and baseline drift, but it does not turn typed text into photographed ink or change its meaning. Changing the font changes appearance, not language. If you paste Hindi, use a Devanagari-capable style and inspect vowel marks before export.\n\nA complete input-to-review example begins with this editable line: “Dear Asha, the jasmine opened this morning. I left the blue notebook beside the window.” Open the homepage editor, paste that line, and choose Oxford Cursive on blank paper with blue ink. The preview should show the same sentence in the selected family, with the greeting, punctuation, and spacing preserved. Switch to Drafting Script to compare a more upright hand and to Margin Flower for a more informal classroom-note appearance. The explanation for choosing Oxford Cursive here is legibility: the short letter has a personal tone, but the reader still needs to distinguish the long sentence from the greeting.\n\nNow review rather than export immediately. Check that “Dear Asha,” remains on one line, that the descender in “jasmine” does not touch the next row, and that the left margin leaves room for a binding. If a paragraph spills awkwardly, remove an accidental hard return or increase line spacing. If a word becomes too small, raise the font size instead of forcing every paragraph onto one page. Those corrections address the actual layout behavior of the editor and prevent a common mistake: assuming a font change can repair badly prepared text.`,
  },
  {
    heading: "Real example: one paragraph in three handwriting styles",
    body: `Use this real paragraph to compare the renderer without changing the wording:\n\n“Dear Asha, the jasmine opened this morning. I left the blue notebook beside the window. We can review the lesson together after lunch.”\n\nOxford Cursive is the first comparison. Its flowing, connected shapes give the note a friendly letter tone, so it works when the message matters more than formal presentation. Drafting Script is the second comparison. Its simpler, more upright appearance is a practical choice for notes that will be read quickly. Margin Flower is the third comparison. Its rounder, informal look suits a classroom notebook or personal reminder, although it may be less restrained for an official-looking page.\n\nThe text remains editable in the homepage editor, so “text text ai” is best handled as an editing instruction rather than a request to add mystery or artificial errors. If the source contains two occurrences of “text,” remove only the accidental one; if there are two intended passages, separate them with a blank line so the layout engine treats them as distinct blocks.\n\nReview the three results against the same four questions: Are all characters visible? Does the line spacing prevent descenders from colliding? Is the selected paper appropriate for writing on after printing? Does the page count match the document? If one style is less readable, replace it instead of compensating with a tiny font size. Open the homepage editor to edit the paragraph, test all three styles, and export only the version you have checked.`,
  },
  {
    heading: "Four checks before printing",
    body: `First, read the preview at actual size, not only in a zoomed view. Look for ambiguous letter pairs such as one and l, or upper- and lower-case I. A highly cursive style can be expressive but less suitable for a page containing names, dates, equations, or instructions. Test that difficult line before styling the whole document, and choose a clearer face when it matters.\n\nSecond, inspect line collisions. Tails from g, p, q, and y may approach the next row, especially when the font is large or the line spacing is narrow. Increase spacing until every line has breathing room. Do not solve this by reducing the font until the page looks empty; clarity should come first.\n\nThird, check the paper and margin. Lined paper supports ordinary notes, blank paper suits letters or clean pages, and grid paper helps with diagrams or answers in the margin. The left margin must still be usable if the sheet will be punched or bound. Reduce text or split a long document rather than crowding the printable area.\n\nFourth, compare the page estimate with the final document. The editor estimates pages from the laid-out lines and current settings. Remove hard returns that copied from a PDF unless they mark a meaningful break, but keep paragraph spacing. Then preview once more and confirm that headings are not stranded at the bottom, signatures have room, and the PNG or PDF contains every intended page. This final check catches the most common export mistake: reviewing only the beginning of a long document.`,
  },
  {
    heading: "When handwriting-style output is not suitable",
    body: `Handwriting-style output is not suitable when the document must remain searchable, selectable, accessible, or identical on every device. Keep ordinary digital text for forms, legal records, databases, emails, and content that later needs to be copied or edited. A rendered page may look handwritten while the underlying text is no longer practically selectable, so accessibility and workflow should decide the format before appearance.\n\nIt is also a poor fit for official signatures, legal declarations, medical records, or documents that imply a person physically wrote the content. The editor renders fonts and layout; it does not authenticate authorship. If a signed page is required, print a clean document and add the signature by hand through the normal process.\n\nAvoid using the effect to misrepresent another person's handwriting or to conceal who prepared a submission. It is also unnecessary for very short snippets where spacing is difficult to control or for highly technical content with many special characters. Unsupported scripts, unusual symbols, and copied equations should be checked in the preview before use.\n\nFinally, do not treat an informal style as appropriate for every audience. A neat lesson note can work for personal study, while a formal letter may need a restrained, easily read style. When the goal is true authorship rather than visual presentation, use a normal document. When the goal is a convincing and practical page, open the homepage editor, keep the wording clear, and choose a style that supports the reader.`,
  },
  {
    heading: "Frequently asked questions about handwriting AI",
    body: `Does this page learn my handwriting? No. It renders your text with selected handwriting fonts and layout controls; it does not clone a personal signature or reproduce exact pen movement.\n\nCan I convert English and Hindi? Yes. Paste the script directly and use a style that supports it. Check Hindi vowel marks in the preview because a style change can affect spacing without translating the text.\n\nWill the PDF look exactly like the preview? The exported document uses the same chosen font and layout settings. Paper, margins, spacing, and font size remain important, so review the complete preview before exporting.\n\nWhy did one line become crowded? The source may contain hard returns, or the selected size and spacing may leave too little room for long letters and descenders. Remove unwanted breaks and increase line spacing rather than shrinking the whole page.\n\nCan I edit the sample before exporting? Yes. The sample is a starting point: open the homepage editor, change the words, and use the same paragraph to compare several styles. The tool preserves the text you enter while changing its visual rendering.`,
  },
];

export function HandwritingLandingPage({ slug }: { slug: string }) {
  const page = landingPageBySlug(slug);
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
      <GuideContent page={page}>
        {page.slug === "free-handwriting-generator" && <Editor />}
        {page.slug === "handwriting-ai" && (
          <>
            <section className="section copy-card-section" aria-labelledby="handwriting-ai-intro">
              <div className="copy-stack-block">
                <h2 id="handwriting-ai-intro">Use handwriting AI as a style-rendering workflow</h2>
                <p className="prose-muted">A handwriting ai generator is most useful when you treat AI as a guided choice system rather than a promise to clone a person’s hand. Paste the text you want, compare readable handwriting styles, adjust the page, and inspect the result before export. Start with the <a href={HANDWRITING_AI_EDITOR_LINK}>homepage editor</a>, or open the <a href="/free-handwriting-generator">handwriting generator</a> for the dedicated editor route.</p>
              </div>
            </section>
            {HANDWRITING_AI_SECTIONS.map(({ heading, body }) => (
              <section className="section copy-card-section" key={heading}>
                <div className="copy-stack-block">
                  <h2>{heading}</h2>
                  {body.split("\n\n").map((paragraph) => <p className="prose-muted" key={paragraph}>{paragraph}</p>)}
                </div>
              </section>
            ))}
          </>
        )}
      </GuideContent>
      <Footer />
    </>
  );
}
