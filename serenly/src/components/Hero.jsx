import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { site } from "../lib/site";
import { content } from "../lib/content";
import { extra } from "../lib/extra";
import { CallLink, WhatsAppLink } from "./ContactLinks";

export default function Hero() {
  const h = content.hero;
  return (
    <section id="top" className="sf-hero">
      <div className="sf-wrap">
        <div className="sf-panel">
          <div className="sf-hero-grid">
            <div className="sf-hero-copy">
              <h1 className="sf-h1">
                {h.title} <span className="sf-accent">{h.accent}</span>.
              </h1>
              <p className="sf-script sf-script-lg">{h.script}</p>
              <p className="sf-lead">{h.line}</p>
              <div className="sf-actions">
                <CallLink section="hero" className="sf-btn sf-btn-orange">
                  <Phone size={18} aria-hidden="true" /> Call {site.phoneDisplay}
                </CallLink>
                <WhatsAppLink section="hero" message={h.waMessage} className="sf-btn sf-btn-blue">
                  <MessageCircle size={18} aria-hidden="true" /> WhatsApp me
                </WhatsAppLink>
              </div>
              <p className="sf-hint">{site.saveHint}</p>
            </div>

            <div className="sf-hero-visual">
              <div className="sf-circle" aria-hidden="true" />
              <picture>
                <source media="(max-width: 1023px)" srcSet={site.heroImageMobile} />
                <img
                  src={site.heroImage}
                  alt={h.alt}
                  className="sf-hero-img"
                  fetchPriority="high"
                  onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
                />
              </picture>
            </div>
          </div>

          {/* Three quick-jump tabs along the bottom edge of the panel */}
          <ul className="sf-tabs">
            {extra.tabs.map(([label, href]) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}