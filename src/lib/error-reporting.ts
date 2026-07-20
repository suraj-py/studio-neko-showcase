type ErrorReportOptions = {
  mechanism?: "manual" | "onerror" | "unhandledrejection" | "react_error_boundary";
  handled?: boolean;
  severity?: "error" | "warning" | "info";
};

export function reportError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  // Log to console for now. Swap this out for a real error-tracking
  // service (Sentry, LogRocket, Vercel monitoring, etc.) when ready.
  console.error("[Studio Neko] Unhandled error:", error, {
    route: window.location.pathname,
    ...context,
  });
}
