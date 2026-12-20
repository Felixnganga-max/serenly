import React from "react";
import { Landmark } from "lucide-react";
import { content } from "../lib/content";
import SectionHead from "./SectionHead";
import { WhatsAppLink } from "./ContactLinks";

export default function GovernmentServices() {
  const c = content.gov;
  return (
    <section id={c.id} className="sf-section">
      <div className="sf-wrap sf-split">
        <SectionHead tagline={c.tagline} title={c.title}>
          <p className="sf-body">{c.line}</p>
        </SectionHead>
        <div>
          <ul className="sf-chips">
            {c.portals.map((p) => (
              <li key={p} className="sf-chip sf-chip-static">
                <Landmark size={14} aria-hidden="true" /> {p}
              </li>
            ))}
          </ul>
          <p className="sf-body sf-mt">{c.note}</p>
          <p className="sf-small">{c.warn}</p>
          <WhatsAppLink section={c.id} message={c.waMessage} className="sf-btn sf-btn-orange sf-mt">
            {c.cta}
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}