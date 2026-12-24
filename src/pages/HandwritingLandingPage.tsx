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
      </GuideContent>
      <Footer />
    </>
  );
}
