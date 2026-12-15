# Cookie Policy

- Service: Niblume
- Website: `https://text2handwriting.site`
- Related policy: [Privacy Policy](/privacy)
- Effective date: 27 November 2026
- Last updated: 3 December 2026

This Policy explains how Niblume uses cookies and similar browser storage. Niblume currently uses only storage needed for core functionality, authentication, security, and quota enforcement.

## 1. Essential cookies

Essential cookies allow Niblume to maintain guest quota, keep an account signed in, and securely complete Google sign-in. Blocking them may prevent login, quota tracking, preview, or export from working correctly.

| Name | Provider | Purpose | Duration |
|---|---|---|---|
| `writey_guest` | Niblume, first party | Identifies a guest browser and enforces Free quota on a best-effort basis | 180 days (Max-Age=15552000); HttpOnly, Secure, SameSite=Lax |
| `writey_session` | Niblume, first party | Maintains an authenticated account session | 30 days (Max-Age=2592000); removed on logout; HttpOnly, Secure, SameSite=Lax |
| `writey_google_state` | Niblume, first party | Protects the Google OAuth flow from request forgery | Up to 10 minutes; removed after callback |
| `writey_google_verifier` | Niblume, first party | Completes Google OAuth PKCE verification | Up to 10 minutes; removed after callback |
| `writey_google_return` | Niblume, first party | Returns the user to an approved same-origin page after Google sign-in | Up to 10 minutes; removed after callback |

Google may use its own cookies on Google's sign-in pages. Those cookies are controlled by Google and covered by Google's policies.

## 2. Local storage

Niblume may store a limited quota fallback in browser local storage so the editor can behave consistently if the backend is temporarily unavailable. This storage does not contain the full source text you type into the editor.

You may clear local storage through your browser settings, but doing so does not reset server-side account or usage records.

## 3. Payment-provider storage

When you open Waffo Pancake checkout or the customer portal, Waffo Pancake may use cookies or similar technology on its own domain for payment, fraud prevention, customer authentication, and session continuity. Those technologies are governed by Waffo Pancake's policies.

Niblume does not use a separate payment cookie on `text2handwriting.site` to store card details.

## 4. Analytics and advertising

Niblume currently does not use non-essential analytics cookies, advertising cookies, retargeting pixels, or social-media tracking pixels.

If non-essential tracking is introduced, this Policy will be updated and an appropriate consent or preference control will be provided where required before those technologies are used.

## 5. Your choices

You can inspect, delete, or block cookies and browser storage through your browser settings. Blocking essential cookies may break guest quota, account login, Google sign-in, or export functions. Cookies used on Google or Waffo Pancake domains must be managed through those services or your browser.

## 6. Changes and contact

We will update this Policy when cookie names, purposes, providers, or durations materially change.

- Service provider: Niblume
- Privacy questions: `privacy@text2handwriting.site`
- General support: `support@text2handwriting.site`
