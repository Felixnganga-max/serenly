import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Coffee, MessageCircle } from "lucide-react";
import assets from "../assets/assets";
import {
  COLLEGE_SYSTEM_URL,
  CBE_SYSTEM_URL,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from "../lib/links";

const HERO_IMG = assets.hero;

// Hero base green: a deepened brand-green so the photo can fade into it
// seamlessly. Overlay gradients below use the same value (as rgb).
const GREEN_BASE = "#33491f";
const GREEN_RGB = "51,73,31";

// Each question opens WhatsApp with a prefilled message.
const QUESTIONS = [
  { q: "Sell more online?", msg: "Hi Serenly, I want to sell more online." },
  { q: "Need a website?", msg: "Hi Serenly, I need a website." },
  {
    q: "Need a business management system?",
    msg: "Hi Serenly, I need a business management system.",
  },
];

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  const fade = (delay = 0) => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? "translateY(0)" : "translateY(12px)",
    transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
  });

  const cardBase =
    "relative z-20 rounded-xl bg-neutral-0 shadow-lg px-4 py-3 lg:absolute";
  const eduLink =
    "group flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 -mx-2 text-xs font-bold text-brand-green hover:bg-brand-green/10 transition-colors";
  const arrow =
    "transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5";

  return (
    // 76px = floating navbar (12px gap + 64px bar). On laptops the hero fills
    // the rest of the viewport so everything is visible at once.
    <section className="px-3 sm:px-4 lg:px-6 pt-3 pb-4">
      <div className="w-full max-w-[1800px] mx-auto">
        <div
          className="relative flex flex-col overflow-hidden rounded-[22px] md:rounded-[28px] lg:min-h-[calc(100dvh-132px)]"
          style={{ background: GREEN_BASE }}
        >
          {/* ───────────── Body ───────────── */}
          <div className="relative grid flex-1 lg:grid-cols-[1.02fr_0.98fr]">
            {/* ───────────── Copy ───────────── */}
            <div
              className="relative z-10 flex flex-col justify-center px-5 py-8 sm:px-8 lg:pl-12 lg:pr-4 xl:pl-16 lg:py-8"
              style={fade(0)}
            >
              <h1 className="font-display text-[28px] sm:text-[38px] lg:text-[38px] xl:text-[46px] 2xl:text-[54px] leading-[1.1] text-neutral-0 max-w-2xl">
                <span className="block text-brand-periwinkle">Serenly:</span>
                Tell the <span className="text-brand-orange-light">story</span>{" "}
                of your product
              </h1>

              <p className="mt-4 font-body text-sm sm:text-[15px] text-neutral-0/80 max-w-md leading-relaxed">
                We are made of stories, and definitely your product has a story.
                This is an opportunity to tell it the correct way.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-pill bg-brand-orange text-neutral-0 font-bold text-[13px] sm:text-sm px-6 py-3 shadow-orange hover:bg-brand-orange-light transition-colors"
                >
                  Tell your story
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center rounded-pill border-[1.5px] border-neutral-0/70 text-neutral-0 font-bold text-[13px] sm:text-sm px-6 py-3 hover:bg-neutral-0 hover:text-brand-green-dark transition-colors"
                >
                  Explore Services
                </Link>
              </div>

              {/* Quote card: three questions, each opens WhatsApp */}
              <div className="mt-6 w-full max-w-[460px] rounded-2xl border border-neutral-0/15 bg-neutral-0/10 backdrop-blur-md px-5 py-4">
                <span
                  aria-hidden="true"
                  className="block font-display text-3xl leading-[0.8] text-brand-orange-light"
                >
                  &ldquo;
                </span>
                <div className="mt-2 flex flex-col divide-y divide-neutral-0/10">
                  {QUESTIONS.map(({ q, msg }) => (
                    <a
                      key={q}
                      href={whatsappLink(msg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 py-2 text-[13px] sm:text-sm font-bold text-neutral-0 hover:text-brand-orange-light transition-colors"
                    >
                      {q}
                      <ArrowUpRight
                        size={15}
                        aria-hidden="true"
                        className={`shrink-0 ${arrow}`}
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* ───────────── Visual ───────────── */}
            <div className="relative flex flex-col" style={fade(0.1)}>
              {/* Photo + green fade overlay */}
              <div className="relative h-[280px] sm:h-[380px] lg:absolute lg:inset-0 lg:h-auto">
                <img
                  src={HERO_IMG}
                  alt="Serenly team building a client's brand story"
                  className="h-full w-full object-cover object-[60%_20%]"
                />
                {/* Desktop: fade from the left (copy side) into the green */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 hidden lg:block"
                  style={{
                    background: `linear-gradient(to right, ${GREEN_BASE} 0%, rgba(${GREEN_RGB},0.8) 14%, rgba(${GREEN_RGB},0.35) 42%, rgba(${GREEN_RGB},0) 75%)`,
                  }}
                />
                {/* Mobile/tablet: fade top + bottom into the green */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 lg:hidden"
                  style={{
                    background: `linear-gradient(to bottom, ${GREEN_BASE} 0%, rgba(${GREEN_RGB},0) 22%, rgba(${GREEN_RGB},0) 55%, ${GREEN_BASE} 100%)`,
                  }}
                />
                {/* Soft bottom shade so floating cards always sit cleanly */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 hidden h-1/3 lg:block"
                  style={{
                    background: `linear-gradient(to top, rgba(${GREEN_RGB},0.55), rgba(${GREEN_RGB},0))`,
                  }}
                />
              </div>

              {/* Floating cards: stacked on mobile, spread out on laptops */}
              <div className="relative z-20 grid gap-3 px-4 pb-6 pt-2 sm:grid-cols-3 sm:px-6 lg:contents">
                {/* Top-right: Digitizing Education */}
                <div className={`${cardBase} lg:right-8 lg:top-8 lg:w-[210px]`}>
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-brand-black">
                    <span className="h-1.5 w-1.5 rounded-pill bg-brand-orange" />
                    Digitizing Education
                  </div>
                  <div className="mt-2 flex flex-col">
                    <a
                      href={COLLEGE_SYSTEM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={eduLink}
                    >
                      College System
                      <ArrowUpRight size={14} aria-hidden="true" className={arrow} />
                    </a>
                    <a
                      href={CBE_SYSTEM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={eduLink}
                    >
                      CBE Learning System
                      <ArrowUpRight size={14} aria-hidden="true" className={arrow} />
                    </a>
                  </div>
                </div>

                {/* Bottom-right: grow your business + WhatsApp number */}
                <div className={`${cardBase} lg:bottom-8 lg:right-8 lg:w-[190px]`}>
                  <p className="text-xs font-bold leading-snug text-brand-black">
                    Want to grow your business?
                  </p>
                  <a
                    href={whatsappLink("Hi Serenly, I want to grow my business.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-brand-green hover:text-brand-orange transition-colors"
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                    {WHATSAPP_DISPLAY}
                  </a>
                </div>

                {/* Bottom-left: coffee invite */}
                <Link
                  to="/contact"
                  className={`${cardBase} flex items-center gap-2.5 transition-shadow hover:shadow-xl lg:bottom-8 lg:left-10 lg:w-[210px]`}
                >
                  <Coffee
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-brand-orange"
                  />
                  <span className="text-xs font-bold leading-snug text-brand-black">
                    Want to have some coffee with us?
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}