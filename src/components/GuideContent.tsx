import type { ReactNode } from "react";
import type { LandingPageDefinition } from "../../shared/landing-pages.ts";

export function GuideContent({ page, children }: { page: LandingPageDefinition; children?: ReactNode }) {
  const free = page.slug === "free-handwriting-generator";
  return (
    <main id="main" className="page-wrap">
      <div className="hero-block">
        <h1 className="display-md">{page.h1}</h1>
        <p className="lede hero-note">{page.intro}</p>
        {!free && <a className="btn btn-primary" href={page.cta.href}>{page.cta.label}</a>}
      </div>
      {children}
      {page.sections.map(({ heading, body }) => (
        <section className="section copy-card-section" key={heading}>
          <div className="copy-stack-block">
            <h2>{heading}</h2>
            <p className="prose-muted">{body}</p>
          </div>
        </section>
      ))}
      <section className="section copy-card-section">
        <h2>Frequently asked questions</h2>
        <div className="home-faq-list">
          {page.faq.map(({ question, answer }) => (
            <div className="copy-card copy-card--sheet copy-card--inset faq-item" key={question}>
              <h3 className="q">{question}</h3>
              <p className="muted">{answer}</p>
            </div>
          ))}
        </div>
        <div className="btn-row">
          <a className="btn btn-primary" href={free && children ? "#editor" : page.cta.href}>
            {free && children ? "Back to the editor" : page.cta.label}
          </a>
          {page.slug === "pdf-to-handwriting" && <a href="/word-to-handwriting">Starting with Word?</a>}
          {page.slug === "handwriting-font-generator" && <a href="/handwriting-styles">Browse all styles</a>}
          {free && <a href="/pricing">Compare plans</a>}
        </div>
      </section>
    </main>
  );
}
