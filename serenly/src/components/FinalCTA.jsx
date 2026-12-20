import React from "react";
import { Phone, MessageCircle, Mail, ArrowUpRight } from "lucide-react";
import { site } from "../lib/site";
import { content } from "../lib/content";
import { CallLink, WhatsAppLink } from "./ContactLinks";

// "Let's connect" block. No footer here: your existing footer stays.
export default function FinalCTA() {
  const c = content.final;
  return (
    <section id="contact" className="sf-final">
      <div className="sf-wrap">
        <div className="sf-final-grid">
          <div>
            <p className="sf-script">Let's connect</p>
            <CallLink section="final" className="sf-phone">
              <Phone size={36} aria-hidden="true" /> {site.phoneDisplay}
            </CallLink>
            <p className="sf-final-line">{c.line}</p>
            <div className="sf-actions">
              <WhatsAppLink section="final" message={c.waMessage} className="sf-btn sf-btn-orange">
                <MessageCircle size={18} aria-hidden="true" /> {c.cta}
              </WhatsAppLink>
            </div>
          </div>

          <div className="sf-final-card">
            <CallLink section="final-card" className="sf-final-link">
              <span><small>Call me</small><strong>{site.phoneDisplay}</strong></span>
              <span className="sf-go"><ArrowUpRight size={18} aria-hidden="true" /></span>
            </CallLink>
            <WhatsAppLink section="final-card" message={c.waMessage} className="sf-final-link">
              <span><small>WhatsApp</small><strong>Send me the problem</strong></span>
              <span className="sf-go"><ArrowUpRight size={18} aria-hidden="true" /></span>
            </WhatsAppLink>
            <a href={`mailto:${site.email}`} className="sf-final-link">
              <span><small>Email</small><strong>{site.email}</strong></span>
              <span className="sf-go"><Mail size={18} aria-hidden="true" /></span>
            </a>
            <p className="sf-final-note">{site.saveHint}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}