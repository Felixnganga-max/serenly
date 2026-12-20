import React from "react";
import { extra } from "../lib/extra";

// Dark band with four plain facts. No stats, no testimonials.
export default function WhyMe() {
  const c = extra.why;
  return (
    <section className="sf-why">
      <div className="sf-wrap">
        <p className="sf-script">{c.tagline}</p>
        <h2 className="sf-h2">{c.title}</h2>
        <ul className="sf-why-grid sf-hscroll">
          {c.cards.map((x) => (
            <li key={x.title} className="sf-why-card">
              <h3 className="sf-why-t">{x.title}</h3>
              <p>{x.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}