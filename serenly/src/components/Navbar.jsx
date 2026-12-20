import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Moon, Sun, LayoutDashboard, LogIn, ArrowUpRight, ChevronDown } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import assets from "../assets/assets";
import { COLLEGE_SYSTEM_URL, CBE_SYSTEM_URL } from "../lib/links";
import SOCIALS from "../lib/socials";
import { services, servicePath, itemPath } from "../lib/services";
import MegaMenu from "./MegaMenu";

// Text-only links. "Services" opens the mega menu; everything else is unchanged.
const NAV = [
  { to: "/", label: "Home", end: true },
  { label: "Services", mega: true },
  { to: "/about", label: "About Us" },
  { to: "/blogs", label: "Blog" },
  { href: COLLEGE_SYSTEM_URL, label: "College System" },
  { href: CBE_SYSTEM_URL, label: "CBE Learning System" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobSvc, setMobSvc] = useState(false);
  const [mega, setMega] = useState(false);
  const timer = useRef(null);
  const { pathname } = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const { isAuthenticated } = useAuth();

  const openMega = () => { clearTimeout(timer.current); setMega(true); };
  const closeMega = () => { clearTimeout(timer.current); setMega(false); };
  const closeSoon = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setMega(false), 140); };
  const closeAll = () => { closeMega(); setMobileOpen(false); setMobSvc(false); };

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

  return (
    <>
      {/* Topmost line: blue, socials only (unchanged) */}
      <div className="flex h-10 w-full items-center justify-center sm:justify-end gap-1 bg-brand-blue px-4 sm:px-6 lg:px-8 2xl:px-12">
        {SOCIALS.map(({ label, href, path }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="flex h-8 w-8 items-center justify-center text-neutral-0 transition-colors hover:bg-neutral-0 hover:text-brand-blue"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d={path} />
            </svg>
          </a>
        ))}
      </div>

      {mega && <div className="nb-backdrop" aria-hidden="true" onClick={closeMega} />}

      <header className={`nb-header ${scrolled ? "is-scrolled" : ""}`} onMouseLeave={closeSoon}>
        <div className="nb-bar">
          {/* Logo (unchanged) */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img src={assets.logo} alt="Serenly" className="h-8 w-8 object-contain" />
            <span className="font-body font-bold text-[17px] tracking-tight text-foreground">Serenly</span>
          </Link>

          <nav className="nb-nav" aria-label="Main">
            <ul>
              {NAV.map((item) => {
                if (item.mega) {
                  const active = pathname.startsWith("/services");
                  return (
                    <li key={item.label} onMouseEnter={openMega}>
                      <button
                        type="button"
                        className={`nb-link ${active ? "is-active" : ""}`}
                        aria-expanded={mega}
                        aria-controls="mega-services"
                        aria-haspopup="true"
                        onClick={() => setMega((v) => !v)}
                      >
                        {item.label}
                        <ChevronDown size={14} aria-hidden="true" className={`nb-chev ${mega ? "is-open" : ""}`} />
                      </button>
                    </li>
                  );
                }
                if (item.href) {
                  return (
                    <li key={item.label} onMouseEnter={closeMega}>
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="nb-link">{item.label}</a>
                    </li>
                  );
                }
                return (
                  <li key={item.label} onMouseEnter={closeMega}>
                    <NavLink to={item.to} end={item.end} className={({ isActive }) => `nb-link ${isActive ? "is-active" : ""}`}>
                      {item.label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="nb-right" onMouseEnter={closeMega}>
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

        {mega && <MegaMenu onNavigate={closeAll} />}

        {mobileOpen && (
          <div className="nb-mobile">
            {NAV.map((item) => {
              if (item.mega) {
                return (
                  <div key={item.label} className="nb-m-row">
                    <button type="button" className="nb-m-link" aria-expanded={mobSvc} onClick={() => setMobSvc((v) => !v)}>
                      {item.label}
                      <ChevronDown size={18} aria-hidden="true" className={`nb-chev ${mobSvc ? "is-open" : ""}`} />
                    </button>
                    {mobSvc && (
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
              return item.href ? (
                <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" onClick={closeAll} className="nb-m-link">
                  {item.label}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : (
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