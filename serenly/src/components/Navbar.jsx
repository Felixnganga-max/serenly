import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Moon,
  Sun,
  LayoutDashboard,
  LogIn,
  ArrowUpRight,
  Home,
  Briefcase,
  Users,
  BookOpen,
  GraduationCap,
  Library,
  Mail,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import assets from "../assets/assets";
import { COLLEGE_SYSTEM_URL, CBE_SYSTEM_URL, whatsappLink } from "../lib/links";

// ⚠️ Replace the Instagram / TikTok / Facebook URLs with your real pages.
// (Brand icons are inline SVGs: lucide-react no longer ships TikTok/WhatsApp.)
const SOCIALS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/serenlydm",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@serenlydm",
    path: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  },
  {
    label: "WhatsApp",
    href: whatsappLink("Hi Serenly"),
    path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/serenlydm",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
];

const NAV = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/services", label: "Services", icon: Briefcase },
  { to: "/about", label: "About Us", icon: Users },
  { to: "/blogs", label: "Blog", icon: BookOpen },
  { href: COLLEGE_SYSTEM_URL, label: "College System", icon: GraduationCap },
  { href: CBE_SYSTEM_URL, label: "CBE Learning System", icon: Library },
  { to: "/contact", label: "Contact", icon: Mail },
];

// Icon stacked over label; the active tab gets a pill indicator
// sitting flush on the bottom edge of the bar.
const itemBase =
  "relative h-full flex flex-col items-center justify-center gap-1 px-2.5 xl:px-4 2xl:px-5 text-[11px] xl:text-[13px] font-semibold whitespace-nowrap transition-colors";

const Indicator = ({ active }) => (
  <span
    aria-hidden="true"
    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] w-9 rounded-t-full bg-brand-orange transition-opacity duration-200 ${
      active ? "opacity-100" : "opacity-0"
    }`}
  />
);

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);
  const accountPath = isAuthenticated ? "/admin" : "/admin/login";
  const accountLabel = isAuthenticated ? "Go to dashboard" : "Admin login";
  const iconBtn =
    "p-2 rounded-full text-brand-green hover:text-brand-orange transition-colors";

  return (
    <>
      {/* ───────────── Topmost line: BLUE, socials only ───────────── */}
      <div className="flex h-10 w-full items-center justify-center sm:justify-end gap-1 bg-brand-blue px-4 sm:px-6 lg:px-8 2xl:px-12">
        {SOCIALS.map(({ label, href, path }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-0 transition-colors hover:bg-neutral-0 hover:text-brand-blue"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d={path} />
            </svg>
          </a>
        ))}
      </div>

    {/* Full-bleed sticky header, 64px tall (h-16). */}
    <header
      className={`sticky top-0 z-50 w-full bg-surface border-b border-border-subtle transition-shadow duration-300 ${
        isScrolled ? "shadow-lg" : "shadow-sm"
      }`}
    >
      <div className="h-16 w-full flex items-center gap-4 px-4 sm:px-6 lg:px-8 2xl:px-12">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src={assets.logo}
            alt="Serenly"
            className="h-8 w-8 object-contain"
          />
          <span className="font-body font-bold text-[17px] tracking-tight text-foreground">
            Serenly
          </span>
        </Link>

        {/* Centered nav — icon over label */}
        <nav className="hidden lg:flex items-stretch h-full mx-auto min-w-0">
          {NAV.map(({ to, href, label, icon: Icon, end }) =>
            href ? (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${itemBase} text-brand-green hover:text-brand-orange`}
              >
                <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                <span>{label}</span>
              </a>
            ) : (
              <NavLink
                key={label}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `${itemBase} ${
                    isActive
                      ? "text-brand-orange"
                      : "text-brand-green hover:text-brand-orange"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                    <span>{label}</span>
                    <Indicator active={isActive} />
                  </>
                )}
              </NavLink>
            )
          )}
        </nav>

        {/* Right cluster */}
        <div className="hidden lg:flex items-center gap-1.5 shrink-0">
          <Link
            to={accountPath}
            aria-label={accountLabel}
            title={isAuthenticated ? "Dashboard" : "Login"}
            className={iconBtn}
          >
            {isAuthenticated ? (
              <LayoutDashboard size={20} strokeWidth={1.8} />
            ) : (
              <LogIn size={20} strokeWidth={1.8} />
            )}
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className={iconBtn}
          >
            {isDark ? (
              <Sun size={20} strokeWidth={1.8} />
            ) : (
              <Moon size={20} strokeWidth={1.8} />
            )}
          </button>
          <Link
            to="/contact"
            className="ml-2 inline-flex items-center rounded-pill border-[1.5px] border-brand-orange px-4 py-2 text-[13px] font-bold text-foreground hover:bg-brand-orange hover:text-neutral-0 transition-colors"
          >
            Let's Meet & Talk
          </Link>
        </div>

        {/* Mobile / tablet toggle */}
        <div className="lg:hidden flex items-center gap-1 ml-auto">
          <Link to={accountPath} aria-label={accountLabel} className={iconBtn}>
            {isAuthenticated ? (
              <LayoutDashboard size={20} strokeWidth={1.8} />
            ) : (
              <LogIn size={20} strokeWidth={1.8} />
            )}
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className={iconBtn}
          >
            {isDark ? (
              <Sun size={20} strokeWidth={1.8} />
            ) : (
              <Moon size={20} strokeWidth={1.8} />
            )}
          </button>
          <button
            type="button"
            className="p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu — full-width panel under the bar */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 max-h-[calc(100dvh-64px)] overflow-y-auto bg-surface border-b border-border-subtle shadow-xl py-4 px-6 flex flex-col gap-1">
          {NAV.map(({ to, href, label }) =>
            href ? (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="text-lg font-display text-foreground py-3 inline-flex items-center gap-2"
              >
                {label}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ) : (
              <Link
                key={label}
                to={to}
                onClick={closeMenu}
                className="text-lg font-display text-foreground py-3"
              >
                {label}
              </Link>
            )
          )}
          <div className="divider my-3" />
          <Link
            to="/contact"
            onClick={closeMenu}
            className="btn btn-primary btn-lg justify-center"
          >
            Get Started
          </Link>
        </div>
      )}
    </header>
    </>
  );
}