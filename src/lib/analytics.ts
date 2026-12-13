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

/** Which tool action triggered the use_tool funnel step. */
export type ToolAction = "preview" | "export";

export type BillingPeriod = "monthly" | "yearly";

export type AnalyticsPlanId = "guest_free" | "free" | "pro";

export type PricingSurface = "pricing_page" | "pricing_overview";

type PageEventFields = {
  surface?: PricingSurface;
  plan_id?: AnalyticsPlanId;
  billing_period?: BillingPeriod;
  reason?: string;
  tool_action?: ToolAction;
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
export function trackPricingViewed(surface: PricingSurface = "pricing_page"): void {
  const path = typeof window === "undefined" ? "" : window.location.pathname;
  if (!claimOncePerSession(`${DEDUPE_PREFIX}:${PAGE_EVENTS.pricingViewed}:${path}`)) return;
  sendPageEvent(PAGE_EVENTS.pricingViewed, {
    surface,
    reason: "套餐价格已实际显示在价格内容中",
  });
}

/** Funnel step: a purchase button was pressed, before the checkout redirect. */
export function trackCheckoutStarted({
  planId,
  billingPeriod,
}: {
  planId: AnalyticsPlanId;
  billingPeriod: BillingPeriod;
}): void {
  sendPageEvent(PAGE_EVENTS.checkoutStarted, {
    plan_id: planId,
    billing_period: billingPeriod,
    reason: "用户点击购买入口",
  });
}

/**
 * Funnel step: the visitor actually used the tool — a preview generation or an
 * export ran successfully. Counted once per session per path, so the funnel
 * records the first real use without re-sending on every refresh or download.
 */
export function trackToolUsed(toolAction: ToolAction): void {
  const path = typeof window === "undefined" ? "" : window.location.pathname;
  if (!claimOncePerSession(`${DEDUPE_PREFIX}:${PAGE_EVENTS.toolUsed}:${path}`)) return;
  sendPageEvent(PAGE_EVENTS.toolUsed, {
    tool_action: toolAction,
    reason:
      toolAction === "preview"
        ? "访客触发了预览生成，工具已被实际使用"
        : "访客触发了导出，工具已被实际使用",
  });
}

/**
 * Purchase-click observation for pricing surfaces. The buy button lives in the
 * shared PricingContent component, so instead of editing each button handler we
 * observe the one request a purchase click always produces: a POST to
 * /api/payments/checkout whose JSON body carries the chosen billing period.
 * The observer only reads the request and never changes the call; the returned
 * cleanup restores the original fetch. Only Pro is purchasable, so plan_id is
 * always "pro" (guest_free / free never reach checkout).
 */
export function observeCheckoutStarts(): () => void {
  if (typeof window === "undefined") return () => {};
  const originalFetch = window.fetch;
  window.fetch = (input, init) => {
    try {
      const url =
        typeof input === "string"
          ? input
          : input instanceof Request
            ? input.url
            : String(input);
      const method = (
        init?.method ?? (input instanceof Request ? input.method : "GET")
      ).toUpperCase();
      if (method === "POST" && url.endsWith("/api/payments/checkout")) {
        let billingPeriod: BillingPeriod = "monthly";
        if (typeof init?.body === "string") {
          try {
            const parsed = JSON.parse(init.body) as {
              billing_period?: BillingPeriod;
            };
            if (parsed.billing_period === "yearly") billingPeriod = "yearly";
          } catch {
            // Body is not readable JSON; the monthly default still records the click.
          }
        }
        trackCheckoutStarted({ planId: "pro", billingPeriod });
      }
    } catch {
      // Analytics must never alter or break the checkout request.
    }
    return originalFetch.call(window, input, init);
  };
  return () => {
    window.fetch = originalFetch;
  };
}
