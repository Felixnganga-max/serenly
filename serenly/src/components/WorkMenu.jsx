import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap, ShoppingBag, Building2, Globe, Store, ArrowUpRight, Phone, MessageCircle } from "lucide-react";
import { WORK_CATEGORIES, workPath } from "../lib/work";

const ICONS = { GraduationCap, ShoppingBag, Building2, Globe, Store };

// Desktop "Our Work" panel. Same two-column shape as the Services menu.
// If your Services menu uses custom classes (nb-mega, nb-panel...), swap the wrapper classes below to match.
export default function WorkMenu({ onNavigate }) {
  return (
    <div
      id="mega-work"
      className="absolute inset-x-0 top-full border-t border-black/10 bg-background shadow-lg"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-8 lg:grid-cols-[1.7fr_1fr] lg:px-8">
        <div>
          <Link to="/our-work" onClick={onNavigate} className="text-sm font-semibold text-foreground hover:underline">
            Our work
          </Link>

          <div className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {WORK_CATEGORIES.map((cat) => {
              const Icon = ICONS[cat.icon];
              return (
                <div key={cat.slug} className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-600 text-white">
                    <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <Link
                      to={workPath(cat)}
                      onClick={onNavigate}
                      className="text-base font-semibold text-foreground hover:underline"
                    >
                      {cat.title}
                    </Link>
                    <p className="mt-0.5 text-sm text-foreground/70">{cat.blurb}</p>
                    <ul className="mt-2 space-y-1">
                      {cat.projects.map((p) => (
                        <li key={p.name}>
                          <a
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={onNavigate}
                            className="inline-flex items-center gap-1 text-sm text-foreground hover:text-orange-700"
                          >
                            {p.name}
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}

            <div className="flex items-end">
              <Link to="/our-work" onClick={onNavigate} className="inline-flex items-center gap-1 text-base font-semibold text-foreground hover:underline">
                See all our work
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <aside className="self-start rounded-2xl bg-black/[0.04] p-6">
          <h3 className="text-sm font-semibold text-foreground">Need something like this?</h3>
          <p className="mt-1 text-sm text-foreground/70">
            Tell me what your business needs. I'll tell you what it takes and what it costs.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href="tel:+254797743366"
              className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700"
            >
              <Phone size={16} aria-hidden="true" />
              Call 0797 743 366
            </a>
            <a
              href="https://wa.me/254797743366"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
            >
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp me
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}