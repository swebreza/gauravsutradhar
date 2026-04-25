import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Briefcase, Sparkles } from "lucide-react";
import { useMode, MODES } from "../context/ModeContext";
import { NAV_LINKS, PROFILE } from "../mock";
import { Button } from "./ui/button";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { mode, setMode, isHiring } = useMode();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 transition-all duration-500 ${
          scrolled ? "top-3" : "top-6"
        }`}
      >
        <nav className="glass-strong rounded-full flex items-center justify-between pl-6 pr-3 py-2.5 shadow-[0_8px_40px_-8px_rgba(0,0,0,0.6)]">
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2e5bff] to-[#0a1a55] flex items-center justify-center text-white font-display font-extrabold text-sm shadow-[0_0_20px_-4px_rgba(46,91,255,0.6)] group-hover:scale-105 transition-transform">
              {PROFILE.initials}
            </span>
            <span className="hidden sm:block font-display font-extrabold tracking-tight text-white text-[15px] uppercase">
              Gourav Sutradhar
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1 font-mono-label text-[11px]">
            {NAV_LINKS.map((link) =>
              link.href.startsWith("/#") ? (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-white/55 hover:text-white px-3 py-1.5 rounded-full hover:bg-white/5 transition-all"
                >
                  {link.label}
                </a>
              ) : (
                <NavLink
                  key={link.label}
                  to={link.href}
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-full transition-all ${
                      isActive
                        ? "text-white bg-white/10"
                        : "text-white/55 hover:text-white hover:bg-white/5"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              )
            )}
          </div>

          <div className="flex items-center gap-2">
            <ModeToggle mode={mode} setMode={setMode} />
            <button
              className="md:hidden ml-1 w-10 h-10 rounded-full glass flex items-center justify-center text-white"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Open menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 pt-24 px-6 bg-black/85 backdrop-blur-2xl animate-fade-up">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="glass rounded-2xl px-5 py-4 text-white font-display text-lg"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`mailto:${PROFILE.email}`}
              className="glass rounded-2xl px-5 py-4 text-white/70 font-mono-label text-xs mt-4"
            >
              {PROFILE.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}

function ModeToggle({ mode, setMode }) {
  return (
    <div className="glass rounded-full p-1 flex items-center gap-1">
      <button
        onClick={() => setMode(MODES.SERVICES)}
        className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.14em] transition-all ${
          mode === MODES.SERVICES
            ? "bg-white text-black"
            : "text-white/55 hover:text-white"
        }`}
        aria-pressed={mode === MODES.SERVICES}
      >
        <Sparkles className="w-3 h-3" />
        <span className="hidden sm:inline">Need Services</span>
        <span className="sm:hidden">Hire</span>
      </button>
      <button
        onClick={() => setMode(MODES.HIRING)}
        className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.14em] transition-all ${
          mode === MODES.HIRING
            ? "bg-[#2e5bff] text-white shadow-[0_0_24px_-6px_rgba(46,91,255,0.7)]"
            : "text-white/55 hover:text-white"
        }`}
        aria-pressed={mode === MODES.HIRING}
      >
        <Briefcase className="w-3 h-3" />
        <span className="hidden sm:inline">I'm Hiring</span>
        <span className="sm:hidden">Recruit</span>
      </button>
    </div>
  );
}
