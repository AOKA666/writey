import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Seo } from "@/components/Seo";
import { configuredSiteUrl } from "@/content/site";
import { buildWebPageJsonLd } from "../../shared/jsonld.ts";
import { landingPageBySlug } from "../../shared/landing-pages.ts";
import { Editor } from "@/components/Editor";
import { GuideContent } from "@/components/GuideContent";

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
          <section className="section copy-card-section" id="handwriting-ai-answer">
            <div className="copy-stack-block">
              <h2>What is handwriting ai?</h2>
              <p className="prose-muted">
                Handwriting ai means using an automated converter to turn typed words into a page that
                looks written in a chosen handwriting style. It does not copy somebody’s signature or
                recreate a person’s exact pen strokes. Niblume selects a font from its style catalogue,
                applies that style to your text, and arranges the result on lined, blank, or grid paper.
                If you want to try this workflow, open the <a href="/#editor">homepage editor</a>, paste
                your paragraph, choose a style, and use Live Preview before exporting. A separate
                <a href="/free-handwriting-generator"> handwriting generator</a> page is also available
                when you want to go directly to the tool.
              </p>
              <p className="prose-muted">
                The phrase <strong>text text ai</strong> is sometimes used for tools that turn repeated
                blocks of plain text into handwriting-style notes. The useful distinction is the same:
                the source remains editable, while the output changes its visual appearance. Keep the
                original text, check the line breaks, and verify that the selected style supports your
                language before you print.
              </p>
            </div>
          </section>
        )}
      </GuideContent>
      <Footer />
    </>
  );
}
