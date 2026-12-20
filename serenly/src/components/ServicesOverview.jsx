import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { services } from "../lib/services";
import { extra } from "../lib/extra";

// Every service as a card. Grid on desktop, swipe row on phones and tablets.
export default function ServicesOverview() {
  const c = extra.overview;
  return (
    <section id="what-i-do" className="sf-section">
      <div className="sf-wrap">
        <div className="sf-center">
          <p className="sf-script">{c.tagline}</p>
          <h2 className="sf-h2">{c.title}</h2>
        </div>
        <ul className="sf-svc-grid sf-hscroll">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.slug}>
                <a href={`#${s.anchor}`} className="sf-svc-card">
                  <span className="sf-svc-top">
                    <span className="sf-tile"><Icon size={22} aria-hidden="true" /></span>
                    {s.badge && <span className="sf-badge sf-badge-sm">{s.badge}</span>}
                  </span>
                  <span className="sf-svc-t">{s.title}</span>
                  <span className="sf-svc-d">{s.blurb}</span>
                  <span className="sf-go"><ArrowUpRight size={18} aria-hidden="true" /></span>
                </a>
              </li>
            );
          })}
          <li>
            <Link to="/services" className="sf-svc-card sf-svc-all">
              <span className="sf-svc-t">See all services</span>
              <span className="sf-svc-d">Full details for every service.</span>
              <span className="sf-go"><ArrowUpRight size={18} aria-hidden="true" /></span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}