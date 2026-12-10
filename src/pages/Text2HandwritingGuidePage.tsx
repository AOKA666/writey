import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Seo } from "@/components/Seo";
import {
  TEXT2HANDWRITING_CTA,
  TEXT2HANDWRITING_LEDE,
  TEXT2HANDWRITING_PATH,
  TEXT2HANDWRITING_SEO,
  TEXT2HANDWRITING_STEPS,
  TEXT2HANDWRITING_TIPS,
  TEXT2HANDWRITING_WHAT_IT_IS,
} from "@/content/text2handwriting";
import "./Text2HandwritingGuidePage.css";

export function Text2HandwritingGuidePage() {
  return (
    <>
      <Seo path={TEXT2HANDWRITING_PATH} />
      <Header />
      <main id="main" className="page-wrap t2h-guide">
        <div className="hero-block">
          <p className="hero-eyebrow">Guide</p>
          <h1 className="display-md">{TEXT2HANDWRITING_SEO.h1}</h1>
          <p className="lede">{TEXT2HANDWRITING_LEDE}</p>
          <div className="btn-row t2h-hero-actions">
            <Link className="btn btn-primary" to={TEXT2HANDWRITING_CTA.primaryHref}>
              {TEXT2HANDWRITING_CTA.primaryLabel}
            </Link>
          </div>
        </div>

        <section className="section copy-card-section" id={TEXT2HANDWRITING_WHAT_IT_IS.id}>
          <h2>{TEXT2HANDWRITING_WHAT_IT_IS.heading}</h2>
          <div className="t2h-prose-grid">
            {TEXT2HANDWRITING_WHAT_IT_IS.paragraphs.map((paragraph, index) => (
              <div className="copy-card copy-card--sheet" key={`${TEXT2HANDWRITING_WHAT_IT_IS.id}-${index}`}>
                <p className="prose-muted">{paragraph}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section copy-card-section" id="steps">
          <h2>How to convert typed text into handwriting-style pages</h2>
          <ol className="t2h-steps-list">
            {TEXT2HANDWRITING_STEPS.map((item) => (
              <li className="t2h-step-card" id={item.id} key={item.id}>
                <span className="t2h-step-badge">Step {item.step}</span>
                <h3 className="t2h-step-title">{item.title}</h3>
                <p className="t2h-step-summary">{item.summary}</p>
                <ul className="t2h-step-details">
                  {item.details.map((detail, index) => (
                    <li key={`${item.id}-${index}`}>{detail}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section className="section copy-card-section" id={TEXT2HANDWRITING_TIPS.id}>
          <h2>{TEXT2HANDWRITING_TIPS.heading}</h2>
          <ul className="t2h-tips-list">
            {TEXT2HANDWRITING_TIPS.paragraphs.map((tip, index) => (
              <li
                className="copy-card copy-card--paper copy-card--inset"
                key={`${TEXT2HANDWRITING_TIPS.id}-${index}`}
              >
                <p className="prose-muted">{tip}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="section copy-card-section">
          <div className="copy-card copy-card--sheet copy-card--inset cta-inset">
            <h2>{TEXT2HANDWRITING_CTA.heading}</h2>
            <p className="prose-muted">{TEXT2HANDWRITING_CTA.body}</p>
            <div className="btn-row">
              <Link className="btn btn-primary" to={TEXT2HANDWRITING_CTA.primaryHref}>
                {TEXT2HANDWRITING_CTA.primaryLabel}
              </Link>
              <Link className="btn btn-secondary" to={TEXT2HANDWRITING_CTA.secondaryHref}>
                {TEXT2HANDWRITING_CTA.secondaryLabel}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
