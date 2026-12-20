import { useEffect } from "react";
import { site } from "../lib/site";

const TITLE = "Sir Felix | IT guy in Nairobi: Windows, Office, websites, ads";
const DESC =
  "Sir Felix fixes IT problems in Nairobi: Windows and Office installs, websites, ads, government portals and business systems. Call 0797 743 366.";

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

export default function Seo() {
  useEffect(() => {
    document.title = TITLE;
    const img = `${site.url}${site.heroImage}`;
    setMeta("name", "description", DESC);
    setMeta("property", "og:title", TITLE);
    setMeta("property", "og:description", DESC);
    setMeta("property", "og:image", img);
    setMeta("property", "og:url", site.url);
    setMeta("property", "og:type", "website");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:image", img);

    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: site.brand,
      alternateName: site.altName,
      founder: { "@type": "Person", name: site.name },
      telephone: site.phoneIntl,
      email: site.email,
      url: site.url,
      image: img,
      areaServed: { "@type": "City", name: site.city },
      makesOffer: [
        "Windows and Linux installation", "Microsoft Office installation", "Computer repair",
        "Website design", "Government portal help", "POS and ERP systems",
        "Meta, TikTok and Google ads", "Printing", "AI and automation",
      ].map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s } })),
    });
    document.head.appendChild(ld);
    return () => ld.remove();
  }, []);
  return null;
}