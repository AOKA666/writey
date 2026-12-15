import { useEffect } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PricingContent } from "@/components/PricingContent";
import { Seo } from "@/components/Seo";
import {
  trackCheckoutStarted,
  trackPricingViewed,
  type PageEventReason,
} from "@/lib/analytics";
import { pricingJsonLd } from "@/lib/schema";

/**
 * Funnel recording for /pricing via the first-party page events channel
 * (see migrations/0005_page_events.sql). Both steps carry a reason:
 * - view_pricing: the page mounted and plan prices are rendered. The
 *   once-per-session dedupe in analytics prevents duplicate records.
 * - begin_checkout: a purchase button was clicked. The plan buttons live in
 *   PricingContent, so PricingPage captures the click at page level and
 *   records it without plan_id (NULL is allowed) before any redirect.
 */
const PRICING_VIEWED_REASON: PageEventReason = "pricing_page_mounted";
const PURCHASE_CLICKED_REASON: PageEventReason = "purchase_button_clicked";

const PURCHASE_CONTROL_SELECTOR =
  "[data-purchase], [data-checkout], button, [role='button'], a[href]";
const PURCHASE_LABEL_PATTERN =
  /\b(upgrade|buy|purchase|subscribe|checkout|get pro|go pro|start pro|choose pro|pay now)\b/i;

function isPurchaseControl(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  const control = target.closest(PURCHASE_CONTROL_SELECTOR);
  if (!control) return false;
  if (control.hasAttribute("data-purchase") || control.hasAttribute("data-checkout")) {
    return true;
  }
  const label = (control.getAttribute("aria-label") ?? control.textContent ?? "").trim();
  return label.length > 0 && PURCHASE_LABEL_PATTERN.test(label);
}

export function PricingPage() {
  useEffect(() => {
    // Funnel step: prices rendered on /pricing.
    trackPricingViewed("pricing_page", PRICING_VIEWED_REASON);
  }, []);

  useEffect(() => {
    // Funnel step: purchase pressed on /pricing, captured before the checkout redirect.
    const onCaptureClick = (event: MouseEvent) => {
      if (!isPurchaseControl(event.target)) return;
      trackCheckoutStarted({ reason: PURCHASE_CLICKED_REASON });
    };
    document.addEventListener("click", onCaptureClick, true);
    return () => document.removeEventListener("click", onCaptureClick, true);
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
