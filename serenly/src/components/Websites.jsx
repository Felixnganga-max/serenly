import React, { useState } from "react";
import { content } from "../lib/content";
import { whatsappLink } from "../lib/links";
import { track } from "../lib/track";
import SectionHead from "./SectionHead";

export default function Websites() {
  const c = content.websites;
  const [type, setType] = useState("");
  const go = () => {
    if (!type) return;
    track("click_whatsapp", c.id);
    window.open(whatsappLink(`Hi Sir Felix, I want a ${type.toLowerCase()} website.`), "_blank", "noopener,noreferrer");
  };
  return (
    <section id={c.id} className="sf-section sf-alt">
      <div className="sf-wrap sf-split">
        <SectionHead tagline={c.tagline} title={c.title}>
          <p className="sf-body">{c.line}</p>
        </SectionHead>
        <div className="sf-card">
          <p id="site-q" className="sf-label">{c.question}</p>
          <div className="sf-chips" role="radiogroup" aria-labelledby="site-q">
            {c.types.map((t) => (
              <button
                key={t}
                type="button"
                role="radio"
                aria-checked={type === t}
                onClick={() => setType(t)}
                className={`sf-chip ${type === t ? "is-on" : ""}`}
              >
                {t}
              </button>
            ))}
          </div>
          <button type="button" onClick={go} disabled={!type} className="sf-btn sf-btn-orange sf-mt">
            {type ? c.cta : c.pick}
          </button>
        </div>
      </div>
    </section>
  );
}