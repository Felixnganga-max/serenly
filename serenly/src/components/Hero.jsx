import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Phone } from "lucide-react";
import { site } from "../lib/site";
import { extra } from "../lib/extra";
import { CallLink } from "./ContactLinks";
import assets from "../assets/assets";
import "./hero.css";

export default function Hero() {
  return (
    <section id="top" className="hx">
      {/* Photo fills the right side and fades into the blue on its left edge */}
      <div className="hx-bg">
        <img
          src={assets.it}
          alt="Sir Felix, IT support and websites in Nairobi"
          className="hx-img"
          fetchPriority="high"
          onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
        />
      </div>
      {/* Blue fade under the navbar so it reads over the photo */}
      <div className="hx-top" aria-hidden="true" />

      <div className="hx-inner">
        <div className="hx-copy">

          <h1 className="hx-h1">
            <span>Fixing IT/Laptop</span>
            <span>problems</span>
          </h1>
          <p className="hx-sub">for you, your friends and your relatives.</p>
          <p className="hx-lead">I'm Sir Felix. When you have IT issues, I'm the guy you call.</p>

          <div className="hx-actions">
            <Link to="/contact" className="hx-btn hx-btn-solid">
              Contact me
              <span className="hx-btn-dot" aria-hidden="true"><ArrowUpRight size={16} /></span>
            </Link>
            <Link to="/services" className="hx-btn hx-btn-outline">
              Services
              <span className="hx-btn-dot hx-btn-dot-orange" aria-hidden="true"><ArrowUpRight size={16} /></span>
            </Link>

            <div className="hx-call">
              <span className="hx-call-ico" aria-hidden="true"><Phone size={18} /></span>
              <div>
                <span className="hx-call-label">Call Sir Felix</span>
                <CallLink section="hero" className="hx-call-num">{site.phoneDisplay}</CallLink>
              </div>
            </div>
          </div>

          <p className="hx-hint">{site.saveHint}</p>
        </div>
      </div>

      <ul className="hx-tabs">
        {extra.tabs.map(([label, href]) => (
          <li key={href}><a href={href}>{label}</a></li>
        ))}
      </ul>
    </section>
  );
}