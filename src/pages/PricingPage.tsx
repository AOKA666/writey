import { useEffect } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PricingContent } from "@/components/PricingContent";
import { Seo } from "@/components/Seo";
import { observeCheckoutStarts, trackPricingViewed } from "@/lib/analytics";
import { pricingJsonLd } from "@/lib/schema";

export function PricingPage() {
  useEffect(() => {
    // 看到价格: page mounted and the plan prices are rendered (once per session per path).
    trackPricingViewed("pricing_page");
    // 点下购买: every buy click starts the checkout request; observe it with a reason.
    return observeCheckoutStarts();
  }, []);

  return (
    <>
      <Seo path="/pricing" jsonLd={pricingJsonLd()} />
      <Header />
      <PricingContent fullPage />
      <Footer />
    </>
  );
}
