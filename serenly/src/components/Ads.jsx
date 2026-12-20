import React from "react";
import { content } from "../lib/content";
import SectionHead from "./SectionHead";
import { WhatsAppLink } from "./ContactLinks";

export default function Ads() {
  const c = content.ads;
  return (
    <section id={c.id} className="sf-section">
      <div className="sf-wrap sf-split">
        <SectionHead tagline={c.tagline} title={c.title} />
        <div>
          <div className="sf-grid sf-grid-3">
            {c.blocks.map((b) => (
              <article key={b.name} className="sf-card">
                <div className="sf-icons">
                  {b.icons.map(({ icon: Icon, label }) => (
                    <span key={label} title={label}>
                      <Icon size={22} aria-hidden="true" className="sf-icon" />
                      <span className="sf-sr">{label}</span>
                    </span>
                  ))}
                </div>
                <h3 className="sf-h3">{b.name}</h3>
                <p className="sf-body">{b.line}</p>
              </article>
            ))}
          </div>
          <p className="sf-body sf-mt">{c.closing}</p>
          <WhatsAppLink section={c.id} message={c.waMessage} className="sf-btn sf-btn-orange sf-mt">
            {c.cta}
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}