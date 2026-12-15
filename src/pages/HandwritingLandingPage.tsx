import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Seo } from "@/components/Seo";
import { configuredSiteUrl } from "@/content/site";
import { buildWebPageJsonLd } from "../../shared/jsonld.ts";
import { LANDING_PAGES, type LandingPageDefinition } from "../../shared/landing-pages.ts";

/** Widened once so the template reads plain sections/FAQ arrays instead of const tuples. */
const LANDING_PAGE_LIST: readonly LandingPageDefinition[] = LANDING_PAGES;

/**
 * Reusable search landing page template. Titles, descriptions, H1s, intros,
 * sections, FAQs, and the homepage tool CTA all come from the shared nine-page
 * definition in shared/landing-pages.ts, so one implementation renders nine
 * unique, indexable pages that each link back to the homepage editor (/#editor).
 */
export function HandwritingLandingPage({ slug }: { slug: string }) {
  const page = LANDING_PAGE_LIST.find((candidate) => candidate.slug === slug);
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
      <main id="main" className="page-wrap">
        <div className="hero-block">
          <h1 className="display-md">{page.h1}</h1>
          <p className="lede">{page.intro}</p>
          <div className="btn-row" style={{ marginTop: "1rem" }}>
            <Link className="btn btn-primary" to={page.cta.href}>
              {page.cta.label}
            </Link>
          </div>
        </div>

        {page.sections.map((section) => (
          <section className="section copy-card-section" key={section.heading}>
            <div className="copy-stack-block">
              <h2>{section.heading}</h2>
              <p className="prose-muted">{section.body}</p>
            </div>
          </section>
        ))}

        <section className="section copy-card-section">
          <h2>Frequently asked questions</h2>
          <div className="home-faq-list">
            {page.faq.map((item) => (
              <div
                className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item"
                key={item.question}
              >
                <h3 className="q">{item.question}</h3>
                <p className="muted">{item.answer}</p>
              </div>
            ))}
          </div>
          <div className="btn-row">
            <Link className="btn btn-primary" to={page.cta.href}>
              {page.cta.label}
            </Link>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-card copy-card--sheet copy-card--inset cta-inset">
            <h2>{page.cta.heading}</h2>
            <p className="prose-muted">{page.cta.body}</p>
            <div className="btn-row">
              <Link className="btn btn-primary" to={page.cta.href}>
                {page.cta.label}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
