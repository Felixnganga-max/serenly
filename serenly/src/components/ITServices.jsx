import React from "react";
import { site } from "../lib/site";
import { content } from "../lib/content";
import SectionHead from "./SectionHead";
import { WhatsAppLink } from "./ContactLinks";

export default function ITServices() {
  const c = content.it;
  return (
    <section id={c.id} className="sf-section">
      <div className="sf-wrap sf-split">
        <SectionHead tagline={c.tagline} title={c.title} />
        <div>
          <ul className="sf-grid sf-grid-2">
            {c.items.map(({ icon: Icon, label }) => (
              <li key={label} className="sf-card sf-row">
                <Icon size={26} aria-hidden="true" className="sf-icon" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
          <p className="sf-body sf-mt">{c.ask} {site.phoneDisplay}.</p>
          <p className="sf-small">{c.note}</p>
          <WhatsAppLink section={c.id} message={c.waMessage} className="sf-btn sf-btn-orange sf-mt">
            {c.cta}
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}