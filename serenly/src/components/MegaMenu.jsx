import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { site } from "../lib/site";
import { services, shortcuts, servicePath } from "../lib/services";
import { CallLink, WhatsAppLink } from "./ContactLinks";

// Large panel under the navbar. Left: every service with a short line.
// Right: shortcuts to the most asked-for items, plus a quick contact card.
export default function MegaMenu({ onNavigate }) {
  return (
    <div id="mega-services" className="nb-mega" role="region" aria-label="Services">
      <div className="nb-mega-inner">
        <div className="nb-mega-left">
          <p className="nb-mega-h">Services</p>
          <ul className="nb-svc-grid">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.slug}>
                  <Link to={servicePath(s)} onClick={onNavigate} className="nb-svc">
                    <span className="nb-tile"><Icon size={20} aria-hidden="true" /></span>
                    <span className="nb-svc-text">
                      <span className="nb-svc-t">
                        {s.title}
                        {s.badge && <span className="nb-badge">{s.badge}</span>}
                      </span>
                      <span className="nb-svc-d">{s.blurb}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
            <li>
              <Link to="/services" onClick={onNavigate} className="nb-svc nb-svc-all">
                <span className="nb-svc-t">See all services <ArrowUpRight size={16} aria-hidden="true" /></span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="nb-mega-right">
          <p className="nb-mega-h">Popular shortcuts</p>
          <div className="nb-cols">
            {shortcuts.map((g) => (
              <div key={g.title}>
                <p className="nb-col-h">{g.title}</p>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} onClick={onNavigate} className="nb-short">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="nb-promo">
            <div>
              <p className="nb-promo-t">Not sure what you need?</p>
              <p className="nb-promo-d">Tell me the problem. I'll point you the right way.</p>
            </div>
            <div className="nb-promo-btns">
              <CallLink section="mega-menu" className="sf-btn sf-btn-orange nb-sm">Call {site.phoneDisplay}</CallLink>
              <WhatsAppLink section="mega-menu" message="Hi Sir Felix, I need help with: " className="sf-btn sf-btn-blue nb-sm">WhatsApp me</WhatsAppLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}