// Tiny analytics wrapper. Does nothing when the env IDs are missing.
const GA = import.meta.env.VITE_GA_ID;
const PIXEL = import.meta.env.VITE_META_PIXEL_ID;

export function initAnalytics() {
  if (typeof window === "undefined" || window.__sfAnalytics) return;
  window.__sfAnalytics = true;
  if (GA) {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA);
  }
  if (PIXEL) {
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL);
    window.fbq("track", "PageView");
  }
}

export function track(event, section) {
  try {
    if (window.gtag) window.gtag("event", event, { section });
    if (window.fbq) window.fbq("trackCustom", event, { section });
  } catch (_) {}
}