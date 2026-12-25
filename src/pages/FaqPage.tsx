import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Seo } from "@/components/Seo";
import { FAQ_GROUPS } from "@/content/faq";
import { faqPageJsonLd } from "@/lib/schema";
import { LANDING_PAGES } from "../../shared/landing-pages.ts";

export function FaqPage() {
  return (
    <>
      <Seo path="/faq" jsonLd={faqPageJsonLd()} />
      <Header />
      <main id="main" className="page-wrap">
        <div className="hero-block">
          <h1 className="display-md">Frequently asked questions</h1>
          <p className="lede">
            Paste text, choose a style, preview the page, and export PDF or PNG with the homepage editor.
          </p>
          <p>
            <Link className="btn btn-primary" to="/#editor">Open the homepage editor</Link>
          </p>
        </div>
        <section className="section copy-card-section" aria-labelledby="faq-worked-example">
          <div className="copy-stack-block">
            <h2 id="faq-worked-example">Worked example: from plain text to a checked page</h2>
            <p>
              Try this editable sample in the <Link to="/#editor">homepage editor</Link>: paste “Reminder: bring the signed permission slip for Friday’s field trip,” choose an upright handwriting style, select lined paper, and preview it. Increase line spacing if the descenders approach the next ruled line, then choose PDF for a printable sheet or PNG for a single-page image. Review the preview for spelling, missing words, awkward breaks, and readable margins before downloading. If a copied PDF paragraph breaks after every printed line, remove those hard returns while keeping intentional blank lines between topics.
            </p>
          </div>
        </section>
        {FAQ_GROUPS.map((group) => (
          <section className="section copy-card-section" key={group.heading}>
            <h2>{group.heading}</h2>
            <div className="home-faq-list">
              {group.items.map((item) => (
                <div className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item" key={item.id}>
                  <h3 className="q">{item.question}</h3>
                  <p className="muted" style={{ whiteSpace: "pre-wrap" }}>{item.answer}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>Handwriting guides</h2>
            <ul className="list-plain">
              {LANDING_PAGES.map((page) => (
                <li key={page.slug}>
                  <Link to={page.canonicalPath}>{page.keyword}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="section copy-card-section">
          <div className="copy-card copy-card--sheet copy-card--inset cta-inset">
            <div className="btn-row">
            <Link className="btn btn-primary" to="/#editor">Open the converter</Link>
            <Link className="btn btn-secondary" to="/acceptable-use">Read acceptable use</Link>
          </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
