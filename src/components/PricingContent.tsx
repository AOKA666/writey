import { useEffect, useRef, useState } from "react";
import { pricingMarkup, pricingOverviewMarkup } from "../../shared/pricing-markup";
import { useSession } from "@/hooks/useSession";
import { trackCheckoutStarted, trackPricingViewed } from "@/lib/analytics";

export function PricingContent({ fullPage = false }: { fullPage?: boolean }) {
  const [yearly, setYearly] = useState(true);
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const { entitlement, requestCheckout, refresh } = useSession();
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!fullPage || new URLSearchParams(window.location.search).get("checkout") !== "success") return;
    setCheckoutMessage("Payment completed. We are confirming your Pro access…");
    let attempts = 0;
    const check = () => {
      attempts += 1;
      void refresh();
      if (attempts >= 5) window.clearInterval(timer);
    };
    check();
    const timer = window.setInterval(check, 2000);
    return () => window.clearInterval(timer);
  }, [fullPage, refresh]);

  useEffect(() => {
    if (fullPage && new URLSearchParams(window.location.search).get("checkout") === "success" && entitlement.plan_id === "pro") {
      setCheckoutMessage("Your Pro plan is active.");
    }
  }, [entitlement.plan_id, fullPage]);

  useEffect(() => {
    const node = contentRef.current;
    // Only report once the plan prices are actually in the DOM.
    if (!node || !node.querySelector(".pricing-amount")) return;
    trackPricingViewed(fullPage ? "pricing_page" : "pricing_overview");
  }, [fullPage]);

  async function startCheckout(billingPeriod: "monthly" | "yearly") {
    trackCheckoutStarted({ planId: "pro", billingPeriod });
    setCheckoutBusy(true);
    setCheckoutMessage("");
    try {
      const result = await requestCheckout(billingPeriod);
      if (result.state === "checkout_ready") {
        window.location.assign(result.checkout_url);
        return;
      }
      setCheckoutMessage(result.message);
    } catch (error) {
      setCheckoutMessage(error instanceof Error ? error.message : "Checkout is temporarily unavailable.");
    } finally {
      setCheckoutBusy(false);
    }
  }

  const html = fullPage
    ? pricingMarkup(yearly, entitlement.payments_open, entitlement.signed_in, checkoutBusy, entitlement.plan_id, entitlement.payment_provider)
    : pricingOverviewMarkup(yearly, entitlement.payments_open, entitlement.signed_in, checkoutBusy, entitlement.plan_id, entitlement.payment_provider, "h2");

  return (
    <>
      <div
        ref={contentRef}
        onClick={(event) => {
          if (!(event.target instanceof Element)) return;
          const billingButton = event.target.closest<HTMLButtonElement>("button[data-billing]");
          if (billingButton) setYearly(billingButton.dataset.billing === "yearly");
          const checkoutButton = event.target.closest<HTMLButtonElement>("button[data-checkout]");
          if (checkoutButton && !checkoutBusy) {
            void startCheckout(checkoutButton.dataset.checkout === "monthly" ? "monthly" : "yearly");
          }
        }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {checkoutMessage ? <p className="form-alert" role="alert">{checkoutMessage}</p> : null}
    </>
  );
}
