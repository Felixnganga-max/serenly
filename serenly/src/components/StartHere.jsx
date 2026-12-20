import React from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "../lib/site";
import { extra } from "../lib/extra";
import { CallLink } from "./ContactLinks";

// Three cards under the hero: two plain, one featured (orange) in the middle.
export default function StartHere() {
  const { fix, call, print } = extra.start;
  const soon = site.printing.comingSoon;
  return (
    <section className="sf-section sf-tight" aria-label="Start here">
      <div className="sf-wrap">
        <ul className="sf-bento sf-hscroll">
          <li>
            <a href={fix.href} className="sf-bcard">
              <span className="sf-tag">{fix.tag}</span>
              <span className="sf-bcard-t">{fix.title}</span>
              <span className="sf-go"><ArrowUpRight size={18} aria-hidden="true" /></span>
            </a>
          </li>
          <li>
            <CallLink section="start-here" className="sf-bcard sf-bcard-hot">
              <span className="sf-tag">{call.tag}</span>
              <span className="sf-bcard-num">{site.phoneDisplay}</span>
              <span className="sf-bcard-hint">{call.hint}</span>
              <span className="sf-go"><ArrowUpRight size={18} aria-hidden="true" /></span>
            </CallLink>
          </li>
          <li>
            <a href={print.href} className="sf-bcard">
              <span className="sf-tag">{soon ? print.soonTag : print.tag}</span>
              <span className="sf-bcard-t">{print.title}</span>
              <span className="sf-go"><ArrowUpRight size={18} aria-hidden="true" /></span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}