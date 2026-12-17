"use client";

import Script from "next/script";
import { useEffect } from "react";

/**
 * Google Analytics 4 — loads only when NEXT_PUBLIC_GA_ID is set (e.g. in Netlify env vars).
 * Sends `click_phone` and `click_whatsapp` events for every tel: / wa.me link on the site,
 * so they can be marked as key events (conversions) in GA4.
 *
 * Note: before enabling, add a cookie-consent banner (GA sets analytics cookies).
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type Gtag = (...args: unknown[]) => void;

export default function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const event = href.startsWith("tel:")
        ? "click_phone"
        : /wa\.me|whatsapp\.com/.test(href)
          ? "click_whatsapp"
          : null;
      if (!event) return;
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      gtag?.("event", event, { link_url: href, page_path: window.location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
