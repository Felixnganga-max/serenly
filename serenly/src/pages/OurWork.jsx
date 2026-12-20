import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Phone } from "lucide-react";
import { PROJECTS, WORK_CATEGORIES, CATEGORY_META, shot } from "../lib/work";
import { site } from "../lib/site";
import { CallLink } from "../components/ContactLinks";
import "../components/hero.css";

const catTitle = (slug) => CATEGORY_META.find((c) => c.slug === slug)?.title;

export default function OurWork() {
  const { hash } = useLocation();

  // Jump to a category when arriving from the navbar menu (/our-work#ecommerce)
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return () => clearTimeout(t);
  }, [hash]);

  const seen = new Set();

  return (
    <>
      <section className="hx ow-hero">
        <div className="hx-inner">
          <div className="hx-copy">
            <span className="hx-chip"><i aria-hidden="true" />{PROJECTS.length} projects</span>
            <h1 className="hx-h1"><span>Our work</span></h1>
            <p className="hx-sub">Websites and systems for real businesses.</p>
            <p className="hx-lead">Scroll through, open any site and see how it works.</p>
          </div>
        </div>
        <ul className="hx-tabs">
          {WORK_CATEGORIES.map((c) => (
            <li key={c.slug}><a href={`#${c.slug}`}>{c.title}</a></li>
          ))}
        </ul>
      </section>

      <div className="ow-list">
        {PROJECTS.map((p, i) => {
          // the first project of each category carries that category's anchor id
          const first = !seen.has(p.category);
          seen.add(p.category);
          return (
            <section key={p.name} id={first ? p.category : undefined} className="ow-panel">
              <article className={`ow-card reveal-up ${i % 2 ? "is-flip" : ""}`}>
                <div className="ow-copy">
                  <span className="hx-chip"><i aria-hidden="true" />{catTitle(p.category)}</span>
                  <h2 className="ow-title">{p.name}</h2>
                  <p className="ow-blurb">{p.blurb}</p>
                  <div className="hx-actions">
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="hx-btn hx-btn-solid">
                      Visit site
                      <span className="hx-btn-dot" aria-hidden="true"><ArrowUpRight size={16} /></span>
                    </a>
                  </div>
                </div>
                <div className="ow-shot">
                  <img
                    src={shot(p)}
                    alt={`${p.name} website`}
                    loading={i < 2 ? "eager" : "lazy"}
                    onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
                  />
                </div>
              </article>
            </section>
          );
        })}
      </div>

      <section className="ow-cta">
        <h2>Want a site or system like these?</h2>
        <div className="hx-actions" style={{ marginTop: 0 }}>
          <Link to="/contact" className="hx-btn hx-btn-solid">
            Contact me
            <span className="hx-btn-dot" aria-hidden="true"><ArrowUpRight size={16} /></span>
          </Link>
          <div className="hx-call">
            <span className="hx-call-ico" aria-hidden="true"><Phone size={18} /></span>
            <div>
              <span className="hx-call-label">Call Sir Felix</span>
              <CallLink section="ourwork" className="hx-call-num">{site.phoneDisplay}</CallLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}