import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PricingContent } from "@/components/PricingContent";
import { Seo } from "@/components/Seo";
import { pricingJsonLd } from "@/lib/schema";

export function PricingPage() {
  return (
    <>
      <Seo path="/pricing" jsonLd={pricingJsonLd()} />
      <Header />
      <PricingContent fullPage />
      <Footer />
    </>
  );
}
