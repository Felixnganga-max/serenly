import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Moon, Sun, LayoutDashboard, LogIn, ChevronDown, Mail, BadgeCheck } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import assets from "../assets/assets";
import SOCIALS from "../lib/socials";
import { site } from "../lib/site";
import { services, servicePath, itemPath } from "../lib/services";
import { WORK_CATEGORIES, workPath } from "../lib/work";
import MegaMenu from "./MegaMenu";
import WorkMenu from "./WorkMenu";

// "Services" and "Our Work" open hover menus. "menu" is the key of the one that is open.
// College System and CBE Learning System now live inside Our Work > Education systems.
const NAV = [
  { to: "/", label: "Home", end: true },
  { label: "Services", menu: "services", base: "/services" },
  { label: "Our Work", menu: "work", base: "/our-work", to: "/our-work" },
  { to: "/about", label: "About Us" },
  { to: "/blogs", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobMenu, setMobMenu] = useState(null); // "services" | "work" | null
  const [menu, setMenu] = useState(null); // desktop: "services" | "work" | null
  const timer = useRef(null);
  const { pathname } = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const { isAuthenticated } = useAuth();

  const openMenu = (key) => { clearTimeout(timer.current); setMenu(key); };
  const closeMenu = () => { clearTimeout(timer.current); setMenu(null); };
  const closeSoon = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setMenu(null), 140); };
  const closeAll = () => { closeMenu(); setMobileOpen(false); setMobMenu(null); };

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => { closeAll(); }, [pathname]); // eslint-disable-line

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") closeAll(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []); // eslint-disable-line

  const accountPath = isAuthenticated ? "/admin" : "/admin/login";
  const accountLabel = isAuthenticated ? "Go to dashboard" : "Admin login";
  const AccountIcon = isAuthenticated ? LayoutDashboard : LogIn;
  const ThemeIcon = isDark ? Sun : Moon;
  // Dark, transparent navbar over the blue hero on Home and Our Work
  const isHome = pathname === "/" || pathname.startsWith("/our-work");

  return (
    <>
      {/* Topmost line: brand orange, a short intro on the left and socials on the right. Put your links in lib/socials.js */}
      <div className="flex h-10 w-full items-center justify-center sm:justify-between gap-1 bg-brand-orange px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="hidden sm:flex items-center gap-5 text-[13px] text-neutral-0">
          <span className="flex items-center gap-1.5"><BadgeCheck size={14} aria-hidden="true" /> Sir Felix, the IT guy in Nairobi</span>
          <a href={`mailto:${site.email}`} className="hidden md:flex items-center gap-1.5 hover:underline"><Mail size={14} aria-hidden="true" /> {site.email}</a>
        </div>
        <div className="flex items-center gap-1">
        {SOCIALS.map(({ label, href, path }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="flex h-8 w-8 items-center justify-center text-neutral-0 transition-colors hover:bg-neutral-0 hover:text-brand-orange"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d={path} />
            </svg>
          </a>
        ))}
        </div>
      </div>

      {menu && <div className="nb-backdrop" aria-hidden="true" onClick={closeMenu} />}

      <header className={`nb-header ${scrolled ? "is-scrolled" : ""} ${isHome ? "nb-dark" : ""}`} onMouseLeave={closeSoon}>
        <div className="nb-bar">
          {/* Logo (unchanged) */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img src={assets.logo} alt="Serenly" className="h-8 w-8 object-contain" />
            <span className="nb-logo font-body font-bold text-[17px] tracking-tight text-foreground">Serenly</span>
          </Link>

          <nav className="nb-nav" aria-label="Main">
            <ul>
              {NAV.map((item) => {
                if (item.menu) {
                  const active = pathname.startsWith(item.base);
                  const open = menu === item.menu;
                  return (
                    <li key={item.label} onMouseEnter={() => openMenu(item.menu)}>
                      <button
                        type="button"
                        className={`nb-link ${active ? "is-active" : ""}`}
                        aria-expanded={open}
                        aria-controls={`mega-${item.menu}`}
                        aria-haspopup="true"
                        onClick={() => setMenu((v) => (v === item.menu ? null : item.menu))}
                      >
                        {item.label}
                        <ChevronDown size={14} aria-hidden="true" className={`nb-chev ${open ? "is-open" : ""}`} />
                      </button>
                    </li>
                  );
                }
                return (
                  <li key={item.label} onMouseEnter={closeMenu}>
                    <NavLink to={item.to} end={item.end} className={({ isActive }) => `nb-link ${isActive ? "is-active" : ""}`}>
                      {item.label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="nb-right" onMouseEnter={closeMenu}>
            <Link to={accountPath} aria-label={accountLabel} title={isAuthenticated ? "Dashboard" : "Login"} className="nb-ico">
              <AccountIcon size={20} strokeWidth={1.8} />
            </Link>
            <button type="button" onClick={toggleTheme} aria-label="Toggle dark mode" className="nb-ico">
              <ThemeIcon size={20} strokeWidth={1.8} />
            </button>
            <Link to="/contact" className="nb-cta">Let's Meet &amp; Talk</Link>
          </div>

          <div className="nb-mob-btns">
            <Link to={accountPath} aria-label={accountLabel} className="nb-ico">
              <AccountIcon size={20} strokeWidth={1.8} />
            </Link>
            <button type="button" onClick={toggleTheme} aria-label="Toggle dark mode" className="nb-ico">
              <ThemeIcon size={20} strokeWidth={1.8} />
            </button>
            <button
              type="button"
              className="nb-ico"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {menu === "services" && <MegaMenu onNavigate={closeAll} />}
        {menu === "work" && <WorkMenu onNavigate={closeAll} />}

        {mobileOpen && (
          <div className="nb-mobile">
            {NAV.map((item) => {
              if (item.menu === "services") {
                const open = mobMenu === "services";
                return (
                  <div key={item.label} className="nb-m-row">
                    <button type="button" className="nb-m-link" aria-expanded={open} onClick={() => setMobMenu(open ? null : "services")}>
                      {item.label}
                      <ChevronDown size={18} aria-hidden="true" className={`nb-chev ${open ? "is-open" : ""}`} />
                    </button>
                    {open && (
                      <div className="nb-m-svc">
                        {services.map((s) => (
                          <div key={s.slug} className="nb-m-group">
                            <Link to={servicePath(s)} onClick={closeAll} className="nb-m-title">
                              {s.title}{s.badge && <span className="nb-badge">{s.badge}</span>}
                            </Link>
                            {/* horizontal scroll keeps the menu short */}
                            <div className="nb-m-chips">
                              {s.items.map((label) => (
                                <Link key={label} to={itemPath(s, label)} onClick={closeAll} className="nb-chip">{label}</Link>
                              ))}
                            </div>
                          </div>
                        ))}
                        <Link to="/services" onClick={closeAll} className="nb-m-all">See all services</Link>
                      </div>
                    )}
                  </div>
                );
              }
              if (item.menu === "work") {
                const open = mobMenu === "work";
                return (
                  <div key={item.label} className="nb-m-row">
                    <button type="button" className="nb-m-link" aria-expanded={open} onClick={() => setMobMenu(open ? null : "work")}>
                      {item.label}
                      <ChevronDown size={18} aria-hidden="true" className={`nb-chev ${open ? "is-open" : ""}`} />
                    </button>
                    {open && (
                      <div className="nb-m-svc">
                        {WORK_CATEGORIES.map((cat) => (
                          <div key={cat.slug} className="nb-m-group">
                            <Link to={workPath(cat)} onClick={closeAll} className="nb-m-title">{cat.title}</Link>
                            <div className="nb-m-chips">
                              {cat.projects.map((p) => (
                                <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" onClick={closeAll} className="nb-chip">{p.name}</a>
                              ))}
                            </div>
                          </div>
                        ))}
                        <Link to="/our-work" onClick={closeAll} className="nb-m-all">See all our work</Link>
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link key={item.label} to={item.to} onClick={closeAll} className="nb-m-link">{item.label}</Link>
              );
            })}
            <Link to="/contact" onClick={closeAll} className="nb-cta nb-cta-block">Let's Meet &amp; Talk</Link>
          </div>
        )}
      </header>
    </>
  );
}