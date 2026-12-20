import React from "react";
import { content } from "../lib/content";
import SectionHead from "./SectionHead";
import { WhatsAppLink } from "./ContactLinks";

export default function BusinessSystems() {
  const c = content.systems;
  return (
    <section id={c.id} className="sf-section sf-alt">
      <div className="sf-wrap sf-split">
        <SectionHead tagline={c.tagline} title={c.title} />
        <div>
          <div className="sf-grid sf-grid-2">
            {c.cards.map(({ icon: Icon, name, line }) => (
              <article key={name} className="sf-card">
                <Icon size={28} aria-hidden="true" className="sf-icon" />
                <h3 className="sf-h3">{name}</h3>
                <p className="sf-body">{line}</p>
              </article>
            ))}
          </div>
          <WhatsAppLink section={c.id} message={c.waMessage} className="sf-btn sf-btn-orange sf-mt">
            {c.cta}
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}