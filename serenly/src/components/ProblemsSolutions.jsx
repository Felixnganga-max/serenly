import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import assets from "../assets/assets";

const CASE_CARDS = [
  {
    tag: "Tell your story",
    caption: "Grow with Facebook & Instagram",
    image: assets.fb,
    href: "/contact", // was missing: <Link> needs a destination
    accent: "orange",
  },
  {
    tag: "Get a Website",
    caption: "It's time, that's why you are here!",
    image: assets.wbs,
    href: "/seo",
    accent: "blue",
  },
];

const ACCENT_HOVER = {
  orange: "group-hover:bg-brand-orange",
  blue: "group-hover:bg-brand-blue",
};

// Shared card shell.
// Mobile: fixed-width slides in a swipe row (snap-start, shrink-0).
// md+: they become equal grid cells.
const cardShell =
  "relative isolate overflow-hidden rounded-[28px] transform-gpu " +
  "shrink-0 snap-start w-[72%] sm:w-[46%] aspect-[4/5] " +
  "md:w-auto md:aspect-[5/4]";

export default function ProblemsSolutions() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section className="pt-6 pb-14 md:pb-16">
      <div className="w-full max-w-[1100px] mx-auto">
        {/* Swipe row on phones/tablets, 3-column grid from md up.
            Negative margin + padding lets the row bleed to the screen edge
            so the next card peeks in as a swipe hint. */}
        <div
          className="
            flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-px-4
            px-4 pb-2 [-webkit-overflow-scrolling:touch]
            [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
            md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-6 md:pb-0
            lg:px-8
          "
        >
          {CASE_CARDS.map(({ tag, caption, image, href, accent }) => (
            <Link
              key={caption}
              to={href}
              className={`group ${cardShell} shadow-md hover:shadow-xl transition-shadow duration-500`}
            >
              <img
                src={image}
                alt={caption}
                draggable="false"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/85 via-brand-black/10 to-transparent" />
              <span className="absolute top-3.5 left-3.5 bg-neutral-0 text-brand-black text-[11px] font-bold px-3 py-1.5 rounded-pill">
                {tag}
              </span>
              <span
                className={`absolute top-3.5 right-3.5 w-8 h-8 rounded-pill bg-neutral-0/90 flex items-center justify-center text-brand-black transition-all duration-300 group-hover:text-neutral-0 group-hover:rotate-45 ${ACCENT_HOVER[accent]}`}
              >
                <ArrowUpRight size={15} />
              </span>
              <span className="absolute bottom-4 left-4 right-4 font-display text-lg sm:text-xl text-neutral-0 leading-tight">
                {caption}
              </span>
            </Link>
          ))}

          {/* Signup card */}
          <div
            className={`${cardShell} bg-brand-green px-5 py-6 flex flex-col justify-between`}
          >
            <div
              className="absolute -right-10 -top-10 w-36 h-36 rounded-pill opacity-20"
              style={{
                background:
                  "radial-gradient(circle, #F5F5F5 0%, transparent 70%)",
              }}
            />
            <span className="relative text-[11px] font-bold uppercase tracking-wider text-neutral-0/70">
              Get Started
            </span>
            <div className="relative">
              <h3 className="font-display text-xl text-neutral-0 leading-tight mb-4">
                Start Your Growth Story Today!
              </h3>
              {submitted ? (
                <p className="text-sm font-bold text-neutral-0">
                  Thanks — we'll be in touch shortly.
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    className="w-full px-4 py-2.5 rounded-pill bg-neutral-0 text-brand-black text-sm placeholder:text-brand-black/40 outline-none focus:ring-2 focus:ring-brand-orange"
                  />
                  <button
                    type="submit"
                    className="w-full px-4 py-2.5 rounded-pill bg-brand-orange text-neutral-0 text-sm font-bold hover:brightness-110 transition-all"
                  >
                    Get Started
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}