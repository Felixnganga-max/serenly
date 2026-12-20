import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { site } from "../lib/site";
import { content } from "../lib/content";
import useReducedMotion from "../hooks/useReducedMotion";
import SectionHead from "./SectionHead";
import Photo from "./Photo";
import { WhatsAppLink } from "./ContactLinks";

export default function Printing() {
  const c = content.printing;
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = c.items.length;

  useEffect(() => {
    if (paused || reduced) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 5000);
    return () => clearInterval(t);
  }, [paused, reduced, n]);

  const item = c.items[i];
  return (
    <section id={c.id} className="sf-section sf-alt">
      <div className="sf-wrap sf-split">
        <SectionHead tagline={c.tagline} title={c.title}>
          {site.printing.comingSoon && <span className="sf-badge">Coming soon</span>}
        </SectionHead>
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="sf-card sf-carousel" role="group" aria-roledescription="carousel" aria-label="Printing items">
            {/* key restarts the fade so word and image change together */}
            <div key={i} className="sf-slide">
              <Photo src={item.image} alt={item.name} label={item.name} className="sf-slide-img" />
              <p className="sf-h3" aria-live="off">{item.name}</p>
            </div>
            <div className="sf-controls">
              <button type="button" className="sf-icon-btn" aria-label="Previous item" onClick={() => setI((i - 1 + n) % n)}>
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <div className="sf-dots">
                {c.items.map((it, d) => (
                  <button
                    key={it.name}
                    type="button"
                    aria-label={`Show ${it.name}`}
                    aria-current={d === i}
                    className={`sf-dot ${d === i ? "is-on" : ""}`}
                    onClick={() => setI(d)}
                  />
                ))}
              </div>
              <button type="button" className="sf-icon-btn" aria-label="Next item" onClick={() => setI((i + 1) % n)}>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
          <WhatsAppLink section={c.id} message={c.waMessage} className="sf-btn sf-btn-orange sf-mt">
            {c.cta}
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}