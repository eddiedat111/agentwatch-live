// Partner: Sentry. Set VITE_SENTRY_DSN in deployment; local demo stays offline.
export async function initSentry() {
  const dsn = globalThis.__SENTRY_DSN__;
  if (!dsn) return { enabled: false, reason: "no DSN configured" };
  const Sentry = await import("@sentry/browser");
  Sentry.init({ dsn, tracesSampleRate: 0.1 });
  return { enabled: true };
}
