// Analytics shim. Pushes to GA4 via gtag (if loaded) AND to dataLayer
// (GTM-friendly). In dev, mirrors to console.
//
// Configure your GA4 Measurement ID via VITE_GA4_ID (e.g. "G-XXXXXXX").
// When set, src/routes/__root.tsx auto-injects the gtag.js loader.

type Props = Record<string, string | number | boolean | null | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export const GA4_ID = (import.meta.env.VITE_GA4_ID as string | undefined) ?? "";

export function trackEvent(event: string, props: Props = {}) {
  if (typeof window === "undefined") return;
  const payload = { event, ...props, ts: Date.now() };

  // GTM dataLayer (always)
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  // GA4 via gtag — flag conversion events explicitly
  if (typeof window.gtag === "function") {
    const conversion =
      event === "waitlist_submit_success" ||
      event === "cta_click" ||
      event === "waitlist_submit_attempt";
    window.gtag("event", event, {
      ...props,
      send_to: GA4_ID || undefined,
      // GA4 marks key events server-side; this hint helps GTM tagging too
      ...(conversion ? { conversion: true } : {}),
    });
  }

  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.debug("[analytics]", payload);
  }
}
