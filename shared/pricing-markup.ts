export type BillingPlanId = "guest_free" | "free" | "pro";
export type BillingProvider = "none" | "waffo";

function billingSwitchMarkup(yearly: boolean): string {
  return `<div class="billing-switch" role="group" aria-label="Billing period"><button type="button" data-billing="monthly" aria-pressed="${!yearly}">Monthly</button><button type="button" data-billing="yearly" aria-pressed="${yearly}">Yearly <span>Save 19%</span></button></div>`;
}

function proActionMarkup(
  yearly: boolean,
  paymentsOpen: boolean,
  signedIn: boolean,
  checkoutBusy: boolean,
  planId: BillingPlanId,
  paymentProvider: BillingProvider,
): string {
  const billingPeriod = yearly ? "yearly" : "monthly";
  if (planId === "pro") {
    return paymentProvider === "waffo"
      ? `<a class="btn btn-primary" href="/api/payments/portal">Manage subscription</a>`
      : `<button class="btn btn-primary" disabled>Current plan</button>`;
  }
  if (!paymentsOpen) return `<button class="btn btn-primary" disabled>Pro coming soon</button>`;
  if (!signedIn) return `<a class="btn btn-primary" href="/login">Sign in to upgrade</a>`;
  return `<button class="btn btn-primary" data-checkout="${billingPeriod}"${checkoutBusy ? " disabled" : ""}>${checkoutBusy ? "Opening secure checkout…" : yearly ? "Choose yearly" : "Choose monthly"}</button>`;
}

function pricingCardsMarkup(
  yearly: boolean,
  paymentsOpen: boolean,
  signedIn: boolean,
  checkoutBusy: boolean,
  planId: BillingPlanId,
  paymentProvider: BillingProvider,
): string {
  const providerName = "Waffo Pancake";
  const proButton = proActionMarkup(yearly, paymentsOpen, signedIn, checkoutBusy, planId, paymentProvider);
  return `<section class="pricing-options" aria-label="Choose your plan">
<article class="pricing-option"><p class="pricing-eyebrow">FOR OCCASIONAL USE</p><h2>Free</h2><p class="pricing-amount">$0<span> / forever</span></p><p class="pricing-billing">No payment needed</p><p class="pricing-allowance"><strong>8</strong> export pages / month</p><ul><li>Watermark-free downloads</li><li>11 handwriting styles</li><li>Standard-quality exports</li><li>PDF &amp; PNG downloads</li></ul><a class="btn btn-secondary" href="/#editor">Start free</a><p class="pricing-note">Try without an account. Sign in only to keep quota across days.</p></article>
<article class="pricing-option pricing-option-pro"><p class="pricing-eyebrow">FOR REGULAR USE</p><h2>Pro${paymentsOpen ? "" : ` <span class="pricing-soon">Coming soon</span>`}</h2><p class="pricing-amount" aria-live="polite">${yearly ? "$3.25" : "$3.99"}<span> / month</span></p><p class="pricing-billing">${yearly ? "$39 billed yearly · Save 19%" : "$3.99 billed monthly"}</p><p class="pricing-allowance"><strong>150</strong> export pages / month</p><ul><li>Everything in signed-in Free</li><li>All 23 handwriting styles</li><li>12 distinctive Pro styles</li><li>Higher-quality exports</li></ul>${proButton}<p class="pricing-note">${paymentsOpen ? `Secure checkout by ${providerName}. Subscription renews automatically until cancelled.` : "Payments are not open yet. When available, Pro subscriptions renew automatically until cancelled."}</p></article>
</section>`;
}

export function pricingOverviewMarkup(
  yearly = true,
  paymentsOpen = false,
  signedIn = false,
  checkoutBusy = false,
  planId: BillingPlanId = "guest_free",
  paymentProvider: BillingProvider = "none",
  headingLevel: "h1" | "h2" = "h1",
): string {
  const heading = `<${headingLevel}>Choose your plan</${headingLevel}>`;
  return `<div class="pricing-overview">
<header class="pricing-heading">${heading}<p>Start free. Upgrade when you need more.</p>${billingSwitchMarkup(yearly)}</header>
${pricingCardsMarkup(yearly, paymentsOpen, signedIn, checkoutBusy, planId, paymentProvider)}
<p class="pricing-currency">All prices in USD. Applicable taxes shown at checkout.</p>
</div>`;
}

export function pricingMarkup(
  yearly = true,
  paymentsOpen = false,
  signedIn = false,
  checkoutBusy = false,
  planId: BillingPlanId = "guest_free",
  paymentProvider: BillingProvider = "none",
): string {
  const providerName = "Waffo Pancake";
  return `<main id="main" class="page-wrap pricing-page">
${pricingOverviewMarkup(yearly, paymentsOpen, signedIn, checkoutBusy, planId, paymentProvider, "h1")}
<details class="pricing-details"><summary>Compare all features and limits</summary><div class="comparison-table"><table><thead><tr><th>Feature</th><th>Free</th><th>Pro</th></tr></thead><tbody>
<tr><td>Export pages / month</td><td>8</td><td>150</td></tr><tr><td>Styles</td><td>11</td><td>23</td></tr><tr><td>Export resolution</td><td>150 dpi</td><td>200 dpi</td></tr><tr><td>PDF &amp; PNG</td><td>Included</td><td>Included</td></tr><tr><td>Watermark</td><td>None</td><td>None</td></tr><tr><td>Previews / day</td><td>10</td><td>50</td></tr><tr><td>Pages per preview</td><td>8</td><td>20</td></tr><tr><td>Export jobs / day</td><td>2</td><td>10</td></tr></tbody></table></div><p>Monthly page limits also apply. Neither plan is unlimited. Saved export history is not available.</p></details>
<section class="pricing-faq"><h2>A few things to know</h2>
<details><summary>Do downloads have a watermark?</summary><p>No. Guest Free, signed-in Free, and Pro downloads are all watermark-free.</p></details>
<details><summary>How are export pages counted?</summary><p>Your allowance counts exported pages, not documents. A five-page export uses five pages. PDF and PNG exports share the same allowance.</p></details>
<details><summary>When does my allowance reset?</summary><p>Monthly allowances reset at the start of each calendar month (UTC). Daily limits reset each day (UTC). Sign in to keep your quota linked to your account.</p></details>
<details><summary>Can I subscribe to Pro now?</summary><p>${paymentsOpen ? `Yes. Choose monthly or yearly billing above, then complete payment through ${providerName}'s secure checkout.` : "Not yet. These are the planned monthly and yearly prices. Payments are not open and you will not be charged. You can use Free now."}</p></details></section>
<p class="pricing-legal"><a href="/terms">Terms</a> · <a href="/refund">Refund policy</a> · <a href="/acceptable-use">Acceptable use</a></p></main>`;
}
