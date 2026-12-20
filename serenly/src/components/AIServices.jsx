import React from "react";
import { content } from "../lib/content";
import SectionHead from "./SectionHead";
import { WhatsAppLink } from "./ContactLinks";

export default function AIServices() {
  const c = content.ai;
  return (
    <section id={c.id} className="sf-section">
      <div className="sf-wrap sf-split">
        <SectionHead tagline={c.tagline} title={c.title}>
          <span className="sf-badge">New</span>
        </SectionHead>
        <div>
          <p className="sf-lead">{c.line}</p>
          <WhatsAppLink section={c.id} message={c.waMessage} className="sf-btn sf-btn-orange sf-mt">
            {c.cta}
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}