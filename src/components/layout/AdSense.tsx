"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { isAdFree } from "@/lib/ads";

const SRC = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6181959399492699";

const adsLoaded = () => document.querySelector('script[src*="adsbygoogle.js"]') !== null;

/**
 * Google AdSense on public pages, except the ad-free ones (see lib/ads.ts).
 *
 * Once the ad script runs it stays active while the visitor moves around the site without
 * a full page load. So going from a page with ads to an ad-free page loads that page afresh.
 */
export function AdSense() {
  const adFree = isAdFree(usePathname());

  // Links to ad-free pages: full page load. Runs first (window, capture), so neither the
  // Next.js router nor a full-screen ad between pages picks up the click.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      if (link.origin !== window.location.origin || !isAdFree(link.pathname) || !adsLoaded()) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      window.location.assign(link.href);
    }
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  // Any other way in, such as the browser's Back button.
  useEffect(() => {
    if (adFree && adsLoaded()) window.location.reload();
  }, [adFree]);

  // React hoists this into <head>.
  return adFree ? null : <script async src={SRC} crossOrigin="anonymous" />;
}
