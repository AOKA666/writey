import { ANALYTICS_MEASUREMENT_ID } from "@/content/site";

/**
 * Analytics provider is [待确认].
 * If VITE_ANALYTICS_MEASUREMENT_ID / ANALYTICS_MEASUREMENT_ID is unset,
 * events stay in a no-op fallback (console.debug in dev only).
 * Events must never include full source_text.
 */
export const ANALYTICS_EVENTS = [
  "preview_generated",
  "export_pdf",
  "export_png",
  "language_switched",
  "quota_hit",
  "acceptable_use_clicked",
] as const;

export type AnalyticsEvent = (typeof ANALYTICS_EVENTS)[number];

export type AnalyticsPayload = {
  language?: "en" | "hi";
  output_format?: "pdf" | "png";
  page_count?: number;
  plan_id?: string;
  quota_kind?: "pages" | "jobs" | "previews";
  style_id?: string;
  paper_type?: string;
};

const FORBIDDEN_KEYS = ["source_text", "text", "content", "body", "password"];

function isSafe(payload: AnalyticsPayload): boolean {
  return !Object.keys(payload).some((k) => FORBIDDEN_KEYS.includes(k));
}

export function track(event: AnalyticsEvent, payload: AnalyticsPayload = {}): void {
  if (!isSafe(payload)) return;
  if (!ANALYTICS_MEASUREMENT_ID) {
    if (import.meta.env.DEV) {
      console.debug("[analytics:noop]", event, payload);
    }
    return;
  }
  // Provider is not confirmed. When an ID is present we still only send
  // a beacon-shaped no-PII payload to a future endpoint; we do not load GA4
  // (or any named vendor) until the provider is confirmed.
  const body = JSON.stringify({ event, payload, ts: new Date().toISOString() });
  try {
    void navigator.sendBeacon?.("/api/analytics", new Blob([body], { type: "application/json" }));
  } catch {
    // no-op
  }
}

/**
 * First-party page events. These go to the site-owned POST /api/events channel
 * (see worker/routes.ts) instead of the unconfirmed third-party provider, so
 * the funnel is recorded even when no vendor measurement ID is configured.
 * Event names and field names are defined here only; pages call these helpers
 * and never build raw event strings themselves.
 */
export const PAGE_EVENTS = {
  pricingViewed: "view_pricing",
  checkoutStarted: "begin_checkout",
  toolUsed: "use_tool",
} as const;

export type PageEventName = (typeof PAGE_EVENTS)[keyof typeof PAGE_EVENTS];

export type BillingPeriod = "monthly" | "yearly";

export type AnalyticsPlanId = "guest_free" | "free" | "pro";

export type PricingSurface = "pricing_page" | "pricing_overview";

/**
 * Why a funnel step was recorded. The vocabulary is closed and defined here
 * only — never free-form user text — so the page events channel keeps the
 * no-user-text rule from migrations/0005_page_events.sql while each record
 * still carries a reason for the analytics/funnel reader. An absent reason
 * keeps the payload byte-identical (undefined keys are dropped by JSON.stringify).
 */
export type PageEventReason =
  | "pricing_page_mounted"
  | "purchase_button_clicked"
  | "tool_preview_generated"
  | "tool_export_generated";

type PageEventFields = {
  surface?: PricingSurface;
  plan_id?: AnalyticsPlanId;
  billing_period?: BillingPeriod;
  reason?: PageEventReason;
};

const PAGE_EVENTS_ENDPOINT = "/api/events";
const DEDUPE_PREFIX = "niblume:event";

const sentInThisPage = new Set<string>();

function claimOncePerSession(key: string): boolean {
  if (sentInThisPage.has(key)) return false;
  sentInThisPage.add(key);
  try {
    if (window.sessionStorage.getItem(key) === "1") return false;
    window.sessionStorage.setItem(key, "1");
  } catch {
    // Blocked storage (private mode) still de-dupes through the in-memory set.
  }
  return true;
}

function sendPageEvent(name: PageEventName, fields: PageEventFields = {}): void {
  if (typeof window === "undefined") return;
  const body = JSON.stringify({ name, path: window.location.pathname, ...fields });
  try {
    if (navigator.sendBeacon?.(PAGE_EVENTS_ENDPOINT, new Blob([body], { type: "application/json" }))) return;
  } catch {
    // Fall back to fetch below.
  }
  try {
    void fetch(PAGE_EVENTS_ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
      keepalive: true,
      credentials: "same-origin",
    }).catch(() => {});
  } catch {
    // Analytics must never break the page or the checkout redirect.
  }
}

/** Funnel step: plan prices rendered. Counted once per session per path. */
export function trackPricingViewed(
  surface: PricingSurface = "pricing_page",
  reason?: PageEventReason,
): void {
  const path = typeof window === "undefined" ? "" : window.location.pathname;
  if (!claimOncePerSession(`${DEDUPE_PREFIX}:${PAGE_EVENTS.pricingViewed}:${path}`)) return;
  sendPageEvent(PAGE_EVENTS.pricingViewed, { surface, reason });
}

/**
 * Funnel step: a purchase button was pressed, before the checkout redirect.
 * plan_id / billing_period are optional because a page-level capture (for
 * example on /pricing) can record the click without plan context; the
 * page_events column allows a NULL plan_id.
 */
export function trackCheckoutStarted({
  planId,
  billingPeriod,
  reason,
}: {
  planId?: AnalyticsPlanId;
  billingPeriod?: BillingPeriod;
  reason?: PageEventReason;
} = {}): void {
  sendPageEvent(PAGE_EVENTS.checkoutStarted, {
    plan_id: planId,
    billing_period: billingPeriod,
    reason,
  });
}

/**
 * Funnel step: the visitor actually used the tool — a conversion/generation
 * action (handwriting preview or export) completed in the editor on this
 * path. Counted once per session per path like trackPricingViewed, so repeat
 * previews stay one record; the first qualifying action wins and its reason
 * is what the funnel reader sees. No user text is ever included.
 */
export function trackToolUsed(reason?: PageEventReason): void {
  const path = typeof window === "undefined" ? "" : window.location.pathname;
  if (!claimOncePerSession(`${DEDUPE_PREFIX}:${PAGE_EVENTS.toolUsed}:${path}`)) return;
  sendPageEvent(PAGE_EVENTS.toolUsed, { reason });
}
