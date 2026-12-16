import { Hono, type Context } from "hono";
import { setCookie, getCookie, deleteCookie } from "hono/cookie";
import {
  WaffoPancake,
  WaffoPancakeError,
  WebhookEventType,
  type WebhookEventData,
} from "@waffo/pancake-ts";
import {
  ACCOUNT_ALIASES_301,
  HOMEPAGE_REDIRECTS_301,
  INDEXABLE_PATHS,
  LEGAL_ALIASES_308,
  NOT_DO_PATHS_301,
  PAGE_EVENT_LIMITS,
  PAGE_EVENT_NAME_SET,
  PAGE_EVENT_PLAN_ID_SET,
  PRODUCT_SYNONYMS_301,
  SPA_PATHS,
  normalizePath,
} from "./routes";
import {
  absoluteUrl,
  confirmedProductionOrigin,
  hostnameFromRequest,
  hostnameOf,
  isOfficialPublicHost,
  OFFICIAL_APEX_HOST,
  OFFICIAL_WWW_HOST,
  SUPPORT_EMAIL,
} from "../shared/site-origin.ts";
import { LANDING_PAGE_PATHS } from "../shared/landing-pages.ts";

export interface Env {
  ASSETS: Fetcher;
  DB?: D1Database;
  SITE_URL?: string;
  AUTH_SECRET?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  ANALYTICS_MEASUREMENT_ID?: string;
  /** Optional bearer token that lets the site owner read /api/events/summary. */
  EVENTS_READ_TOKEN?: string;
  PAYMENT_PROVIDER?: "waffo";
  WAFFO_MODE?: "test" | "prod";
  WAFFO_MERCHANT_ID?: string;
  WAFFO_PRIVATE_KEY_BASE64?: string;
  WAFFO_STORE_ID?: string;
  WAFFO_MONTHLY_PRODUCT_ID?: string;
  WAFFO_YEARLY_PRODUCT_ID?: string;
}

type Variables = { sessionId?: string };

const app = new Hono<{ Bindings: Env; Variables: Variables }>();

const COOKIE = "writey_session";
const GUEST = "writey_guest";
const GOOGLE_OAUTH_STATE = "writey_google_state";
const GOOGLE_OAUTH_VERIFIER = "writey_google_verifier";
const GOOGLE_OAUTH_RETURN = "writey_google_return";

function productionOrigin(env: Env): string | null {
  return confirmedProductionOrigin(env.SITE_URL);
}

function htmlShouldNoindex(env: Env, path: string, status: number, host: string): boolean {
  if (status === 404 || path === "/login" || path === "/register" || path === "/404") return true;
  if (!productionOrigin(env)) return true;
  // Even when SITE_URL is set, non-official hosts (including *.workers.dev) stay noindex.
  return !isOfficialPublicHost(host);
}

function isLoopbackHost(host: string): boolean {
  return host === "localhost" || host === "127.0.0.1" || host === "::1" || host === "[::1]";
}

function officialCanonicalRedirect(request: Request): string | null {
  const host = hostnameFromRequest(request);
  if (!isOfficialPublicHost(host)) return null;
  const url = new URL(request.url);
  const urlHost = hostnameOf(url.hostname);
  const loopback = isLoopbackHost(urlHost);
  const needsApex = host === OFFICIAL_WWW_HOST;
  // HTTP→HTTPS only when the request URL itself is on the official host.
  // Skip when wrangler dev is reached via 127.0.0.1 / localhost so local smoke can set Host.
  const needsHttps = url.protocol === "http:" && !loopback;
  if (!needsHttps && !needsApex) return null;
  const dest = new URL(url.toString());
  dest.protocol = "https:";
  dest.hostname = OFFICIAL_APEX_HOST;
  dest.port = "";
  return dest.toString();
}

async function rewriteHtmlRobotsNoindex(res: Response): Promise<Response> {
  const type = res.headers.get("content-type") || "";
  if (!type.toLowerCase().includes("text/html")) return res;
  const html = await res.text();
  const next = /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i.test(html)
    ? html.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, '<meta name="robots" content="noindex, nofollow" />')
    : html.replace(/<head([^>]*)>/i, '<head$1>\n    <meta name="robots" content="noindex, nofollow" />');
  const headers = new Headers(res.headers);
  headers.delete("content-length");
  return new Response(next, { status: res.status, headers });
}

function jsonError(c: { json: (d: unknown, s?: number) => Response }, code: string, message: string, status = 400) {
  return c.json({ ok: false, error: { code, message } }, status);
}

function monthKey(d = new Date()): string {
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}
function dayKey(d = new Date()): string {
  return d.toISOString().slice(0, 10);
}
function resetAt(period: string): string {
  const [y, m] = period.split("-").map(Number);
  return new Date(Date.UTC(y, m, 1)).toISOString();
}

function limits(plan: string, _signedIn = false) {
  const pro = plan === "pro";
  return {
    pages_limit: pro ? 150 : 8,
    jobs_limit: pro ? 10 : 2,
    previews_limit: pro ? 50 : 10,
    pages_per_preview_limit: pro ? 20 : 8,
    // Free and Pro exports are watermark-free, including guest Free exports.
    watermark: false,
  };
}

function defaultEntitlement(partial: Record<string, unknown> = {}) {
  const plan = String(partial.plan_id ?? "guest_free");
  const signedIn = Boolean(partial.signed_in);
  const period = monthKey();
  return {
    subject_id: partial.subject_id ?? "guest:anonymous",
    signed_in: signedIn,
    email: (partial.email as string | null) ?? null,
    plan_id: plan,
    period_yyyy_mm: period,
    pages_used: Number(partial.pages_used ?? 0),
    jobs_used_today: Number(partial.jobs_used_today ?? 0),
    previews_used_today: Number(partial.previews_used_today ?? 0),
    quota_reset_at: resetAt(period),
    payments_open: false as const,
    payments_state: "payments_closed" as const,
    ...limits(plan, signedIn),
  };
}

function withPaymentState(env: Env, entitlement: ReturnType<typeof defaultEntitlement>) {
  const provider = activePaymentProvider(env);
  const open = provider !== "none";
  return {
    ...entitlement,
    payments_open: open,
    payments_state: open ? ("payments_open" as const) : ("payments_closed" as const),
    payment_provider: provider,
  };
}

async function pbkdf2(password: string, salt: Uint8Array): Promise<string> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: 100000 },
    key,
    256,
  );
  return [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i += 1) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

async function loadEntitlement(env: Env, userId: string | null, guestId: string | null, email: string | null) {
  const subject = userId ?? (guestId ? `guest:${guestId}` : "guest:anonymous");
  const plan = userId ? "free" : "guest_free";
  const period = monthKey();
  const today = dayKey();
  if (!env.DB) {
    return { entitlement: defaultEntitlement({ subject_id: subject, signed_in: Boolean(userId), email, plan_id: plan }), backend: "local_fallback" as const };
  }
  try {
    let row = await env.DB.prepare(
      "SELECT * FROM entitlements WHERE subject_id = ?",
    )
      .bind(subject)
      .first<{
        plan_id: string;
        period_yyyy_mm: string;
        pages_used: number;
        jobs_used_today: number;
        previews_used_today: number;
        usage_day: string;
        quota_reset_at: string;
      }>();
    if (row && userId) {
      const user = await env.DB.prepare("SELECT plan_id, email FROM users WHERE user_id = ?").bind(userId).first<{ plan_id: string; email: string }>();
      if (user) {
        row = { ...row, plan_id: user.plan_id };
        email = user.email;
      }
    }
    if (!row) {
      const lim = limits(plan, Boolean(userId));
      await env.DB.prepare(
        `INSERT INTO entitlements (subject_id, plan_id, period_yyyy_mm, pages_used, jobs_used_today, previews_used_today, usage_day, quota_reset_at, updated_at)
         VALUES (?, ?, ?, 0, 0, 0, ?, ?, ?)`,
      )
        .bind(subject, plan, period, today, resetAt(period), new Date().toISOString())
        .run();
      return {
        entitlement: defaultEntitlement({ subject_id: subject, signed_in: Boolean(userId), email, plan_id: plan, ...lim }),
        backend: "d1" as const,
      };
    }
    if (row.period_yyyy_mm !== period) {
      row.period_yyyy_mm = period;
      row.pages_used = 0;
      row.quota_reset_at = resetAt(period);
    }
    if (row.usage_day !== today) {
      row.jobs_used_today = 0;
      row.previews_used_today = 0;
      row.usage_day = today;
    }
    return {
      entitlement: defaultEntitlement({
        subject_id: subject,
        signed_in: Boolean(userId),
        email,
        plan_id: userId ? row.plan_id : "guest_free",
        pages_used: row.pages_used,
        jobs_used_today: row.jobs_used_today,
        previews_used_today: row.previews_used_today,
        period_yyyy_mm: row.period_yyyy_mm,
        quota_reset_at: row.quota_reset_at,
      }),
      backend: "d1" as const,
    };
  } catch {
    return { entitlement: defaultEntitlement({ subject_id: subject, signed_in: Boolean(userId), email, plan_id: plan }), backend: "local_fallback" as const };
  }
}

type AppContext = Context<{ Bindings: Env; Variables: Variables }>;

function base64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function randomBase64Url(byteLength = 32): string {
  return base64Url(crypto.getRandomValues(new Uint8Array(byteLength)));
}

async function sha256Base64Url(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return base64Url(new Uint8Array(digest));
}

function safeReturnTo(value: string | undefined): string {
  if (
    !value ||
    value.length > 512 ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\") ||
    value.toLowerCase().includes("%5c")
  ) {
    return "/#editor";
  }
  const base = new URL("https://niblume.invalid");
  const parsed = new URL(value, base);
  if (parsed.origin !== base.origin) return "/#editor";
  return `${parsed.pathname}${parsed.search}${parsed.hash}`;
}

function googleCallbackUrl(c: AppContext): string {
  return `${new URL(c.req.url).origin}/api/auth/google/callback`;
}

function googleFailure(c: AppContext, code: string) {
  return c.redirect(`/login?error=${encodeURIComponent(code)}`, 302);
}

async function createUserSession(c: AppContext, userId: string): Promise<void> {
  const sessionId = crypto.randomUUID();
  const now = new Date().toISOString();
  const expires = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString();
  await c.env.DB!.prepare(
    "INSERT INTO sessions (session_id, user_id, guest_id, created_at, expires_at) VALUES (?, ?, NULL, ?, ?)",
  )
    .bind(sessionId, userId, now, expires)
    .run();
  setCookie(c, COOKIE, sessionId, {
    httpOnly: true,
    secure: true,
    sameSite: "Lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

async function resolveSession(c: AppContext) {
  const sessionId = getCookie(c, COOKIE);
  const guestExisting = getCookie(c, GUEST);
  if (!c.env.DB || !sessionId) {
    return { userId: null as string | null, guestId: guestExisting ?? null, email: null as string | null };
  }
  const row = await c.env.DB.prepare(
    "SELECT user_id, guest_id, expires_at FROM sessions WHERE session_id = ?",
  )
    .bind(sessionId)
    .first<{ user_id: string | null; guest_id: string | null; expires_at: string }>();
  if (!row || new Date(row.expires_at) < new Date()) {
    return { userId: null, guestId: guestExisting ?? row?.guest_id ?? null, email: null };
  }
  let email: string | null = null;
  if (row.user_id) {
    const user = await c.env.DB.prepare("SELECT email FROM users WHERE user_id = ?").bind(row.user_id).first<{ email: string }>();
    email = user?.email ?? null;
  }
  return { userId: row.user_id, guestId: row.guest_id ?? guestExisting ?? null, email };
}

function waffoConfigured(env: Env): boolean {
  return Boolean(
    env.WAFFO_MODE && env.WAFFO_MERCHANT_ID && env.WAFFO_PRIVATE_KEY_BASE64 && env.WAFFO_STORE_ID &&
      env.WAFFO_MONTHLY_PRODUCT_ID && env.WAFFO_YEARLY_PRODUCT_ID,
  );
}

function activePaymentProvider(env: Env): "none" | "waffo" {
  return env.PAYMENT_PROVIDER === "waffo" && waffoConfigured(env) ? "waffo" : "none";
}

function decodeBase64Utf8(value: string): string {
  const binary = atob(value.replace(/\s+/g, ""));
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function waffoClient(env: Env): WaffoPancake {
  if (!waffoConfigured(env)) throw new Error("Waffo Pancake is not configured.");
  return new WaffoPancake({
    merchantId: env.WAFFO_MERCHANT_ID!,
    privateKey: decodeBase64Utf8(env.WAFFO_PRIVATE_KEY_BASE64!),
    environment: env.WAFFO_MODE!,
  });
}

function waffoErrorMessage(error: unknown): string {
  if (error instanceof WaffoPancakeError) {
    return error.errors.map((item) => item.message).filter(Boolean).join("; ").slice(0, 240) || error.message;
  }
  return error instanceof Error ? error.message.slice(0, 240) : "Waffo Pancake request failed.";
}

function attachGuest(c: Parameters<typeof setCookie>[0], guestId: string) {
  setCookie(c, GUEST, guestId, {
    httpOnly: true,
    secure: true,
    sameSite: "Lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 180,
  });
}

app.all("/api/*", async (c, next) => {
  c.header("Cache-Control", "no-store");
  await next();
});

app.use("*", async (c, next) => {
  const dest = officialCanonicalRedirect(c.req.raw);
  if (dest) return c.redirect(dest, 301);
  return next();
});

app.get("/api/auth/google", async (c) => {
  if (!c.env.GOOGLE_CLIENT_ID || !c.env.GOOGLE_CLIENT_SECRET) {
    return googleFailure(c, "google_not_configured");
  }
  if (!c.env.DB) return googleFailure(c, "backend_unavailable");

  const state = randomBase64Url();
  const verifier = randomBase64Url(48);
  const challenge = await sha256Base64Url(verifier);
  const returnTo = safeReturnTo(c.req.query("returnTo"));
  const shortCookie = {
    httpOnly: true,
    secure: true,
    sameSite: "Lax" as const,
    path: "/",
    maxAge: 10 * 60,
  };
  setCookie(c, GOOGLE_OAUTH_STATE, state, shortCookie);
  setCookie(c, GOOGLE_OAUTH_VERIFIER, verifier, shortCookie);
  setCookie(c, GOOGLE_OAUTH_RETURN, returnTo, shortCookie);

  const authorize = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  authorize.searchParams.set("client_id", c.env.GOOGLE_CLIENT_ID);
  authorize.searchParams.set("redirect_uri", googleCallbackUrl(c));
  authorize.searchParams.set("response_type", "code");
  authorize.searchParams.set("scope", "openid email profile");
  authorize.searchParams.set("state", state);
  authorize.searchParams.set("code_challenge", challenge);
  authorize.searchParams.set("code_challenge_method", "S256");
  authorize.searchParams.set("prompt", "select_account");
  return c.redirect(authorize.toString(), 302);
});

app.get("/api/auth/google/callback", async (c) => {
  const clearOauthCookies = () => {
    deleteCookie(c, GOOGLE_OAUTH_STATE, { path: "/" });
    deleteCookie(c, GOOGLE_OAUTH_VERIFIER, { path: "/" });
    deleteCookie(c, GOOGLE_OAUTH_RETURN, { path: "/" });
  };
  const expectedState = getCookie(c, GOOGLE_OAUTH_STATE);
  const verifier = getCookie(c, GOOGLE_OAUTH_VERIFIER);
  const returnTo = safeReturnTo(getCookie(c, GOOGLE_OAUTH_RETURN));
  const state = c.req.query("state");
  const code = c.req.query("code");
  const oauthError = c.req.query("error");

  if (oauthError) {
    clearOauthCookies();
    return googleFailure(c, oauthError === "access_denied" ? "google_cancelled" : "google_failed");
  }
  if (!c.env.GOOGLE_CLIENT_ID || !c.env.GOOGLE_CLIENT_SECRET || !c.env.DB) {
    clearOauthCookies();
    return googleFailure(c, "google_not_configured");
  }
  if (!state || !expectedState || state !== expectedState || !code || !verifier) {
    clearOauthCookies();
    return googleFailure(c, "google_state_invalid");
  }

  try {
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: c.env.GOOGLE_CLIENT_ID,
        client_secret: c.env.GOOGLE_CLIENT_SECRET,
        code,
        code_verifier: verifier,
        grant_type: "authorization_code",
        redirect_uri: googleCallbackUrl(c),
      }),
    });
    if (!tokenResponse.ok) throw new Error("token_exchange_failed");
    const tokens = (await tokenResponse.json()) as { access_token?: string };
    if (!tokens.access_token) throw new Error("missing_access_token");

    const profileResponse = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    });
    if (!profileResponse.ok) throw new Error("profile_failed");
    const profile = (await profileResponse.json()) as {
      sub?: string;
      email?: string;
      email_verified?: boolean;
    };
    const email = profile.email?.trim().toLowerCase();
    if (!profile.sub || !email || profile.email_verified !== true) {
      throw new Error("unverified_google_email");
    }

    const linked = await c.env.DB.prepare(
      "SELECT user_id FROM oauth_accounts WHERE provider = 'google' AND provider_subject = ?",
    )
      .bind(profile.sub)
      .first<{ user_id: string }>();
    let userId = linked?.user_id;
    const now = new Date().toISOString();
    if (!userId) {
      const existing = await c.env.DB.prepare("SELECT user_id FROM users WHERE email = ?")
        .bind(email)
        .first<{ user_id: string }>();
      userId = existing?.user_id ?? crypto.randomUUID();
      if (!existing) {
        await c.env.DB.prepare(
          "INSERT INTO users (user_id, email, password_hash, password_salt, plan_id, created_at, updated_at) VALUES (?, ?, '', '', 'free', ?, ?)",
        )
          .bind(userId, email, now, now)
          .run();
      }
      await c.env.DB.prepare(
        "INSERT OR IGNORE INTO oauth_accounts (provider, provider_subject, user_id, email, created_at) VALUES ('google', ?, ?, ?, ?)",
      )
        .bind(profile.sub, userId, email, now)
        .run();
    }

    await createUserSession(c, userId);
    clearOauthCookies();
    return c.redirect(returnTo, 302);
  } catch {
    clearOauthCookies();
    return googleFailure(c, "google_failed");
  }
});

app.get("/api/session", async (c) => {
  let guestId = getCookie(c, GUEST);
  if (!guestId) {
    guestId = crypto.randomUUID();
    attachGuest(c, guestId);
  }
  const sess = await resolveSession(c);
  const { entitlement, backend } = await loadEntitlement(c.env, sess.userId, sess.guestId ?? guestId, sess.email);
  return c.json({ ok: true, entitlement: withPaymentState(c.env, entitlement), backend });
});

app.post("/api/auth/register", async (c) => {
  if (!c.env.DB) return jsonError(c, "backend_unavailable", "Account storage is not available in this preview. You can still use the editor as a guest.", 503);
  const body = (await c.req.json<{ email?: string; password?: string }>().catch(() => ({}))) as {
    email?: string;
    password?: string;
  };
  const email = body.email?.trim().toLowerCase();
  const password = body.password ?? "";
  if (!email || !email.includes("@")) return jsonError(c, "invalid_email", "Enter a valid email address.");
  if (password.length < 8) return jsonError(c, "weak_password", "Use at least 8 characters.");
  const existing = await c.env.DB.prepare("SELECT user_id FROM users WHERE email = ?").bind(email).first();
  if (existing) return jsonError(c, "email_taken", "An account with this email already exists. Try logging in.", 409);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await pbkdf2(password, salt);
  const userId = crypto.randomUUID();
  const now = new Date().toISOString();
  await c.env.DB.prepare(
    "INSERT INTO users (user_id, email, password_hash, password_salt, plan_id, created_at, updated_at) VALUES (?, ?, ?, ?, 'free', ?, ?)",
  )
    .bind(userId, email, hash, [...salt].map((b) => b.toString(16).padStart(2, "0")).join(""), now, now)
    .run();
  await createUserSession(c, userId);
  const { entitlement, backend } = await loadEntitlement(c.env, userId, null, email);
  return c.json({ ok: true, entitlement: withPaymentState(c.env, entitlement), backend });
});

app.post("/api/auth/login", async (c) => {
  if (!c.env.DB) return jsonError(c, "backend_unavailable", "Account storage is not available in this preview.", 503);
  const body = (await c.req.json<{ email?: string; password?: string }>().catch(() => ({}))) as {
    email?: string;
    password?: string;
  };
  const email = body.email?.trim().toLowerCase();
  const password = body.password ?? "";
  const user = await c.env.DB.prepare(
    "SELECT user_id, email, password_hash, password_salt FROM users WHERE email = ?",
  )
    .bind(email ?? "")
    .first<{ user_id: string; email: string; password_hash: string; password_salt: string }>();
  if (!user || !user.password_hash || !user.password_salt) {
    return jsonError(c, "invalid_credentials", "Email or password is incorrect. If you created this account with Google, continue with Google instead.", 401);
  }
  const hash = await pbkdf2(password, hexToBytes(user.password_salt));
  if (hash !== user.password_hash) return jsonError(c, "invalid_credentials", "Email or password is incorrect.", 401);
  await createUserSession(c, user.user_id);
  const { entitlement, backend } = await loadEntitlement(c.env, user.user_id, null, user.email);
  return c.json({ ok: true, entitlement: withPaymentState(c.env, entitlement), backend });
});

app.post("/api/auth/logout", async (c) => {
  const sessionId = getCookie(c, COOKIE);
  if (sessionId && c.env.DB) {
    await c.env.DB.prepare("DELETE FROM sessions WHERE session_id = ?").bind(sessionId).run();
  }
  deleteCookie(c, COOKIE, { path: "/" });
  return c.json({ ok: true });
});

app.post("/api/quota/consume", async (c) => {
  const body = (await c.req.json<{ kind?: string; pages?: number }>().catch(() => ({}))) as {
    kind?: string;
    pages?: number;
  };
  const kind = body.kind;
  const pages = Math.max(0, Math.floor(Number(body.pages ?? 0)));
  // Never accept or store source_text.
  if (body && "source_text" in (body as Record<string, unknown>)) {
    return jsonError(c, "forbidden_field", "source_text is not accepted by this API.");
  }
  const sess = await resolveSession(c);
  const guestId = sess.guestId ?? getCookie(c, GUEST) ?? crypto.randomUUID();
  if (!getCookie(c, GUEST)) attachGuest(c, guestId);
  const loaded = await loadEntitlement(c.env, sess.userId, guestId, sess.email);
  const ent = { ...loaded.entitlement };
  if (kind === "pages") {
    ent.pages_used += pages;
    ent.jobs_used_today += 1;
  } else if (kind === "jobs") {
    ent.jobs_used_today += 1;
  } else if (kind === "previews") {
    ent.previews_used_today += 1;
  } else {
    return jsonError(c, "invalid_kind", "kind must be pages, jobs, or previews.");
  }
  if (c.env.DB && loaded.backend === "d1") {
    await c.env.DB.prepare(
      `UPDATE entitlements SET pages_used = ?, jobs_used_today = ?, previews_used_today = ?, usage_day = ?, period_yyyy_mm = ?, updated_at = ?
       WHERE subject_id = ?`,
    )
      .bind(
        ent.pages_used,
        ent.jobs_used_today,
        ent.previews_used_today,
        dayKey(),
        monthKey(),
        new Date().toISOString(),
        ent.subject_id,
      )
      .run();
  }
  return c.json({ ok: true, entitlement: withPaymentState(c.env, ent), backend: loaded.backend });
});

app.post("/api/payments/checkout", async (c) => {
  const session = await resolveSession(c);
  if (!session.userId || !session.email) return jsonError(c, "login_required", "Log in before starting checkout.", 401);
  if (!c.env.DB) return jsonError(c, "backend_unavailable", "Payments require the account database.", 503);
  const provider = activePaymentProvider(c.env);
  if (provider === "none") {
    return c.json({ ok: true, state: "payments_closed", payments_open: false,
      message: `Payments are not open yet. You can keep using the Free plan or contact ${SUPPORT_EMAIL}.` });
  }
  const body = await c.req.json<{ billing_period?: string }>().catch(() => ({} as { billing_period?: string }));
  const billingPeriod = body.billing_period === "monthly" ? "monthly" : "yearly";
  const origin = productionOrigin(c.env) ?? new URL(c.req.url).origin;
  const productId = billingPeriod === "monthly" ? c.env.WAFFO_MONTHLY_PRODUCT_ID! : c.env.WAFFO_YEARLY_PRODUCT_ID!;
  try {
    const checkout = await waffoClient(c.env).checkout.authenticated.create({
      productId,
      currency: "USD",
      buyerIdentity: session.userId,
      buyerEmail: session.email,
      orderMerchantExternalId: `niblume-${crypto.randomUUID()}`,
      successUrl: `${origin}/pricing?checkout=success`,
      metadata: {
        user_id: session.userId,
        plan_id: "pro",
        billing_period: billingPeriod,
        product_id: productId,
      },
    });
    return c.json({ ok: true, state: "checkout_ready", payments_open: true, checkout_url: checkout.checkoutUrl });
  } catch (error) {
    return jsonError(c, "checkout_unavailable", `Waffo Pancake rejected checkout: ${waffoErrorMessage(error)}`, 502);
  }
});

app.get("/api/payments/portal", async (c) => {
  const session = await resolveSession(c);
  if (!session.userId) return c.redirect("/login?returnTo=%2Fpricing", 302);
  if (activePaymentProvider(c.env) !== "waffo") {
    return jsonError(c, "portal_unavailable", "Subscription management is not available for the active payment provider.", 503);
  }
  try {
    const { portalUrl } = await waffoClient(c.env).auth.createCustomerPortalLink({
      storeId: c.env.WAFFO_STORE_ID!,
      buyerIdentity: session.userId,
    });
    c.header("Cache-Control", "no-store");
    c.header("Referrer-Policy", "no-referrer");
    return c.redirect(portalUrl, 302);
  } catch (error) {
    return jsonError(c, "portal_unavailable", `Waffo Pancake customer portal failed: ${waffoErrorMessage(error)}`, 502);
  }
});

app.post("/api/payments/waffo/webhook", async (c) => {
  const rawBody = await c.req.text();
  const signature = c.req.header("X-Waffo-Signature");
  if (!signature) return jsonError(c, "invalid_signature", "Missing Waffo webhook signature.", 401);
  if (!c.env.DB) return jsonError(c, "backend_unavailable", "Payments require the account database.", 503);
  if (!waffoConfigured(c.env)) return jsonError(c, "provider_not_configured", "Waffo Pancake is not configured.", 503);

  let event;
  try {
    event = waffoClient(c.env).webhooks.verify<WebhookEventData>(rawBody, signature, {
      environment: c.env.WAFFO_MODE!,
    });
  } catch {
    return jsonError(c, "invalid_signature", "Invalid or expired Waffo webhook signature.", 401);
  }
  if (event.mode !== c.env.WAFFO_MODE || event.storeId !== c.env.WAFFO_STORE_ID) {
    return jsonError(c, "invalid_event_scope", "Webhook environment or store does not match Niblume.", 400);
  }
  if (!event.eventType || !event.eventId || !event.data?.orderId) {
    return jsonError(c, "invalid_event", "Invalid Waffo webhook event.", 400);
  }

  const duplicate = await c.env.DB.prepare(
    "SELECT event_id FROM waffo_payment_events WHERE mode = ? AND store_id = ? AND event_type = ? AND event_id = ?",
  ).bind(event.mode, event.storeId, event.eventType, event.eventId).first<{ event_id: string }>();
  if (duplicate) return c.json({ ok: true, duplicate: true });

  const data = event.data;
  const linked = await c.env.DB.prepare(
    "SELECT user_id, product_id FROM waffo_subscriptions WHERE order_id = ? AND store_id = ? AND mode = ?",
  ).bind(data.orderId, event.storeId, event.mode).first<{ user_id: string; product_id: string | null }>();
  const metadataUserId = data.orderMetadata?.user_id;
  const identityUserId = data.merchantProvidedBuyerIdentity;
  if (metadataUserId && identityUserId && metadataUserId !== identityUserId) {
    return jsonError(c, "identity_mismatch", "Signed Waffo customer identifiers do not match.", 400);
  }
  const userId = identityUserId ?? metadataUserId ?? linked?.user_id;
  const now = new Date().toISOString();
  const eventInsert = c.env.DB.prepare(
    `INSERT INTO waffo_payment_events (mode, store_id, event_type, event_id, user_id, order_id, received_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
  ).bind(event.mode, event.storeId, event.eventType, event.eventId, userId ?? null, data.orderId, now);

  if (!userId) {
    await eventInsert.run();
    return c.json({ ok: true, ignored: "user_not_linked" });
  }
  const user = await c.env.DB.prepare("SELECT user_id FROM users WHERE user_id = ?")
    .bind(userId).first<{ user_id: string }>();
  if (!user) {
    await eventInsert.run();
    return c.json({ ok: true, ignored: "user_not_found" });
  }

  const productId = data.orderMetadata?.product_id ?? linked?.product_id ?? null;
  const allowedProduct = productId === c.env.WAFFO_MONTHLY_PRODUCT_ID || productId === c.env.WAFFO_YEARLY_PRODUCT_ID;
  const subscriptionDomainEvent = event.eventType.startsWith("subscription.") &&
    event.eventType !== WebhookEventType.SubscriptionPaymentSucceeded;
  const statements: D1PreparedStatement[] = [eventInsert];
  if (subscriptionDomainEvent) {
    statements.push(c.env.DB.prepare(
      `INSERT INTO waffo_subscriptions
       (user_id, order_id, store_id, mode, product_id, billing_period, status, current_period_end, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(user_id) DO UPDATE SET order_id = excluded.order_id, store_id = excluded.store_id,
       mode = excluded.mode, product_id = COALESCE(excluded.product_id, waffo_subscriptions.product_id),
       billing_period = COALESCE(excluded.billing_period, waffo_subscriptions.billing_period),
       status = excluded.status,
       current_period_end = COALESCE(excluded.current_period_end, waffo_subscriptions.current_period_end),
       updated_at = excluded.updated_at`,
    ).bind(
      userId,
      data.orderId,
      event.storeId,
      event.mode,
      productId,
      data.billingPeriod ?? data.orderMetadata?.billing_period ?? null,
      data.orderStatus ?? event.eventType.replace("subscription.", ""),
      data.currentPeriodEnd ?? null,
      now,
      now,
    ));
  }

  const grantsPro = allowedProduct && [
    WebhookEventType.SubscriptionActivated,
    WebhookEventType.SubscriptionRenewed,
    WebhookEventType.SubscriptionRecovered,
    WebhookEventType.SubscriptionPlanChanged,
    WebhookEventType.SubscriptionUncanceled,
  ].includes(event.eventType as WebhookEventType);
  const revokesPro = allowedProduct && [
    WebhookEventType.SubscriptionCanceled,
    WebhookEventType.RefundSucceeded,
  ].includes(event.eventType as WebhookEventType);
  if (grantsPro || revokesPro) {
    const plan = grantsPro ? "pro" : "free";
    statements.push(
      c.env.DB.prepare("UPDATE users SET plan_id = ?, updated_at = ? WHERE user_id = ?").bind(plan, now, userId),
      c.env.DB.prepare("UPDATE entitlements SET plan_id = ?, updated_at = ? WHERE subject_id = ?").bind(plan, now, userId),
    );
  }

  try {
    await c.env.DB.batch(statements);
  } catch (error) {
    const racedDuplicate = await c.env.DB.prepare(
      "SELECT event_id FROM waffo_payment_events WHERE mode = ? AND store_id = ? AND event_type = ? AND event_id = ?",
    ).bind(event.mode, event.storeId, event.eventType, event.eventId).first<{ event_id: string }>();
    if (racedDuplicate) return c.json({ ok: true, duplicate: true });
    throw error;
  }
  return c.json({ ok: true });
});

app.post("/api/waitlist", async (c) => {
  const body = (await c.req.json<{
    kind?: string;
    name?: string;
    email?: string;
    organisation?: string;
    message?: string;
  }>().catch(() => ({}))) as {
    kind?: string;
    name?: string;
    email?: string;
    organisation?: string;
    message?: string;
  };
  const email = body.email?.trim();
  if (!email || !email.includes("@")) return jsonError(c, "invalid_email", "Enter a valid email address.");
  const kind = body.kind === "payments_open" ? "payments_open" : "teams_education";
  if (c.env.DB) {
    await c.env.DB.prepare(
      "INSERT INTO waitlist (id, kind, name, email, organisation, message, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
    )
      .bind(
        crypto.randomUUID(),
        kind,
        body.name ?? null,
        email,
        body.organisation ?? null,
        body.message ?? null,
        new Date().toISOString(),
      )
      .run();
  }
  return c.json({ ok: true });
});

app.post("/api/analytics", async (c) => {
  const body = (await c.req.json<Record<string, unknown>>().catch(() => ({}))) as Record<string, unknown>;
  if (body.source_text || (body.payload && typeof body.payload === "object" && body.payload && "source_text" in (body.payload as object))) {
    return jsonError(c, "forbidden_field", "Events must never include source_text.");
  }
  // Provider [待确认]. Do not forward to a vendor. Do not log payload bodies.
  return c.json({ ok: true, accepted: Boolean(c.env.ANALYTICS_MEASUREMENT_ID), vendor: "noop_until_confirmed" });
});

function internalTokenMatches(env: Env, provided: string | null): boolean {
  const expected = env.EVENTS_READ_TOKEN;
  if (!expected || !provided || expected.length !== provided.length) return false;
  let diff = 0;
  for (let index = 0; index < expected.length; index += 1) {
    diff |= expected.charCodeAt(index) ^ provided.charCodeAt(index);
  }
  return diff === 0;
}

async function eventsReadAllowed(c: AppContext): Promise<boolean> {
  const authorization = c.req.header("authorization") ?? "";
  const bearer = authorization.toLowerCase().startsWith("bearer ")
    ? authorization.slice(7).trim()
    : null;
  if (internalTokenMatches(c.env, bearer ?? c.req.query("token") ?? null)) return true;
  try {
    const session = await resolveSession(c);
    if (session.userId) return true;
  } catch {
    // Fall through to the environment guard below.
  }
  // Reuse the existing environment guard: a preview/local Worker has no confirmed
  // production origin, so counts stay readable there. The official production host
  // still requires EVENTS_READ_TOKEN or a signed-in session.
  return productionOrigin(c.env) === null && !isOfficialPublicHost(hostnameFromRequest(c.req.raw));
}

app.post("/api/events", async (c) => {
  const raw = await c.req.text().catch(() => "");
  if (raw.length > PAGE_EVENT_LIMITS.bodyBytes) {
    return jsonError(c, "payload_too_large", "Event payload is too large.", 413);
  }
  let parsed: unknown = {};
  try {
    parsed = raw.trim() ? JSON.parse(raw) : {};
  } catch {
    return jsonError(c, "invalid_json", "Event payload must be JSON.");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return jsonError(c, "invalid_payload", "Event payload must be a JSON object.");
  }
  const body = parsed as Record<string, unknown>;
  if ("source_text" in body) {
    return jsonError(c, "forbidden_field", "Events must never include source_text.");
  }
  const name = typeof body.name === "string" ? body.name.trim() : "";
  if (!PAGE_EVENT_NAME_SET.has(name)) {
    return jsonError(c, "invalid_event_name", "Event name is not in the recorded allowlist.");
  }
  const path = typeof body.path === "string" ? body.path.trim() : "/";
  if (!path.startsWith("/") || path.length > PAGE_EVENT_LIMITS.path) {
    return jsonError(c, "invalid_path", "Event path must be a short site-relative path.");
  }
  const planIdInput = body.planId ?? body.plan_id ?? null;
  if (planIdInput !== null && planIdInput !== undefined && typeof planIdInput !== "string") {
    return jsonError(c, "invalid_plan_id", "planId must be a plan identifier.");
  }
  const planId = typeof planIdInput === "string" ? planIdInput.trim() : "";
  if (planId && !PAGE_EVENT_PLAN_ID_SET.has(planId)) {
    return jsonError(c, "invalid_plan_id", "planId must be guest_free, free, or pro.");
  }
  const surfaceInput = body.surface ?? null;
  if (surfaceInput !== null && surfaceInput !== undefined && typeof surfaceInput !== "string") {
    return jsonError(c, "invalid_surface", "surface must be a short label.");
  }
  const surface = typeof surfaceInput === "string" ? surfaceInput.trim() : "";
  if (surface.length > PAGE_EVENT_LIMITS.surface) {
    return jsonError(c, "invalid_surface", "surface must be 64 characters or fewer.");
  }
  const anonSessionId = getCookie(c, GUEST) ?? "anonymous";
  if (c.env.DB) {
    try {
      await c.env.DB.prepare(
        `INSERT INTO page_events (name, path, plan_id, surface, anon_session_id, created_at)
         VALUES (?, ?, ?, ?, ?, ?)`,
      )
        .bind(name, path, planId || null, surface || null, anonSessionId, new Date().toISOString())
        .run();
    } catch {
      // Recording is best-effort: a storage failure must never break the page.
    }
  }
  return c.body(null, 204);
});

app.get("/api/events/summary", async (c) => {
  if (!(await eventsReadAllowed(c))) {
    return jsonError(c, "events_read_forbidden", "Event counts are available to the site owner only.", 401);
  }
  const requested = (c.req.query("name") ?? "").trim();
  if (requested && !PAGE_EVENT_NAME_SET.has(requested)) {
    return jsonError(c, "invalid_event_name", "Event name is not in the recorded allowlist.");
  }
  if (!c.env.DB) {
    return jsonError(c, "backend_unavailable", "Event storage is not available in this preview.", 503);
  }
  try {
    const rows = await c.env.DB.prepare(
      "SELECT name, COUNT(*) AS total FROM page_events GROUP BY name",
    ).all<{ name: string; total: number }>();
    const counts: Record<string, number> = {};
    for (const allowedName of PAGE_EVENT_NAME_SET) counts[allowedName] = 0;
    for (const row of rows.results ?? []) {
      counts[row.name] = Number(row.total ?? 0);
    }
    const count = requested
      ? counts[requested] ?? 0
      : Object.values(counts).reduce((sum, value) => sum + value, 0);
    return c.json({ ok: true, name: requested || null, count, counts, backend: "d1" });
  } catch {
    return jsonError(c, "events_unavailable", "Event counts could not be read.", 503);
  }
});

app.get("/robots.txt", (c) => {
  const origin = productionOrigin(c.env);
  let body = "User-agent: *\nAllow: /\nDisallow: /login\nDisallow: /register\n";
  if (origin) {
    body += `Sitemap: ${origin}/sitemap.xml\n`;
  } else {
    body += "# Production sitemap omitted until a confirmed production SITE_URL is set.\n";
  }
  return c.text(body, 200, { "Content-Type": "text/plain; charset=utf-8" });
});

app.get("/sitemap.xml", (c) => {
  const origin = productionOrigin(c.env);
  const sitemapPaths = [...new Set([...INDEXABLE_PATHS, ...LANDING_PAGE_PATHS])];
  const urls = origin
    ? sitemapPaths.map((path) => {
        const loc = absoluteUrl(origin, path);
        return `  <url><loc>${loc}</loc></url>`;
      }).join("\n")
    : "";
  const inner = urls ? `\n${urls}\n` : "\n";
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${inner}</urlset>\n`;
  return c.text(xml, 200, { "Content-Type": "application/xml; charset=utf-8" });
});

async function asset(c: { req: Request | { url: string; raw?: Request }; env: Env; header: (k: string, v: string) => void }, path: string, status = 200, requestPath?: string) {
  const raw = "raw" in c.req && c.req.raw ? c.req.raw : (c.req as Request);
  const url = new URL(raw.url);
  url.pathname = path;
  const res = await c.env.ASSETS.fetch(new Request(url.toString(), raw));
  // html_handling = "none" matches exact files only; a miss arrives as 404.
  // Return upstream failures untouched so the SPA branch can fall back to
  // /index.html instead of masking the miss as the caller's status.
  if (res.status >= 400) return res;
  const headers = new Headers(res.headers);
  const logicalPath = requestPath ?? (status === 404 ? "/404" : path);
  const host = hostnameFromRequest(raw);
  const noindex = htmlShouldNoindex(c.env, logicalPath, status, host);
  if (noindex) {
    headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  if (status === 404) {
    headers.set("Cache-Control", "no-store");
  }
  const outgoing = new Response(res.body, { status, headers });
  if (noindex) return rewriteHtmlRobotsNoindex(outgoing);
  return outgoing;
}

app.all("*", async (c) => {
  const url = new URL(c.req.url);
  const path = normalizePath(url.pathname);

  if (LEGAL_ALIASES_308[path]) {
    return c.redirect(LEGAL_ALIASES_308[path], 308);
  }
  if (HOMEPAGE_REDIRECTS_301.includes(path)) {
    // Retired pages (e.g. /handwriting-generator) were merged into "/".
    // Permanent, cacheable redirect, served before any asset handling.
    return c.body(null, 301, {
      Location: "/",
      "Cache-Control": "public, max-age=31536000",
    });
  }
  if (PRODUCT_SYNONYMS_301.includes(path) || NOT_DO_PATHS_301.includes(path)) {
    return c.redirect("/", 301);
  }
  if (ACCOUNT_ALIASES_301[path]) {
    return c.redirect(ACCOUNT_ALIASES_301[path], 301);
  }
  if (path === "/faq") {
    const destination = new URL("/", url);
    destination.search = url.search;
    return c.redirect(destination.toString(), 301);
  }

  // Static files (assets, fonts, favicon, prerendered HTML)
  if (
    path.startsWith("/assets/") ||
    path.startsWith("/fonts/") ||
    path.startsWith("/handwriting-styles/") ||
    path === "/favicon.svg" ||
    path === "/favicon.ico"
  ) {
    return c.env.ASSETS.fetch(c.req.raw);
  }

  // Registered page routes (incl. the nine landing pages): serve the
  // prerendered file when it exists, otherwise fall back to the SPA entry
  // with 200 so the client router renders the matching page. Paths not in
  // SPA_PATHS skip this block and reach the 404 handler below.
  if (SPA_PATHS.has(path)) {
    const file = path === "/" ? "/index.html" : `${path}/index.html`;
    const res = await asset(c, file, 200, path);
    if (res.status === 404) return asset(c, "/index.html", 200, path);
    return res;
  }

  return asset(c, "/404.html", 404, "/404");
});

export default {
  fetch: (request: Request, env: Env, ctx: ExecutionContext) => app.fetch(request, env, ctx),
};
