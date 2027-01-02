import { Editor } from "@/components/Editor";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { QaControls } from "@/components/QaControls";
import { Seo } from "@/components/Seo";
import { PricingContent } from "@/components/PricingContent";
import { HomeHero, HomeSteps, HomeQuestions } from "@/components/HomeCopy";
import { homeJsonLd } from "@/lib/schema";

export function HomePage() {
  return (
    <>
      <Seo path="/" jsonLd={homeJsonLd()} />
      <Header />
      <main id="main" className="page-wrap">
        <HomeHero />
        <Editor />
        {import.meta.env.VITE_ENABLE_QA === "1" ? <QaControls /> : null}
        <HomeSteps />
        <section className="section" aria-label="Handwriting generator">
          <p>Ready to turn your own words into a page? Try the <a href="/free-handwriting-generator">handwriting generator</a>.</p>
          <p><a href="/handwriting-styles">handwriting styles</a></p>
        </section>
        <section className="section home-pricing-section">
          <PricingContent />
        </section>
        <HomeQuestions />
      </main>
      <Footer />
    </>
  );
}
