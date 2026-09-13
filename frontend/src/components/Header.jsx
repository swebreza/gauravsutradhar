import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { PROFILE } from "../content/site";

const NAV = [
  { label: "Library", to: "/library" },
  { label: "Experience", to: "/experience" },
  { label: "About", to: "/about" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 border-b ${
        scrolled || open ? "bg-ink/90 backdrop-blur-md border-line" : "bg-transparent border-transparent"
      }`}
    >
      <div className="container-x flex h-16 md:h-20 items-center justify-between">
        <Link to="/" className="font-serif text-[22px] leading-none tracking-tight text-paper">
          {PROFILE.name}
        </Link>

        <nav className="hidden md:flex items-center gap-10 text-[14px]">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `link-u ${isActive ? "text-paper" : "text-dim hover:text-paper"}`}>
              {item.label}
            </NavLink>
          ))}
          <a href="#contact" className="link-u text-dim hover:text-paper">
            Contact
          </a>
        </nav>

        <button
          type="button"
          className="md:hidden eyebrow text-paper py-2"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" className="md:hidden container-x h-[calc(100dvh-4rem)] flex flex-col justify-center gap-6 pb-24">
          {[...NAV, { label: "Contact", to: "#contact" }].map((item, i) =>
            item.to.startsWith("#") ? (
              <a key={item.label} href={item.to} onClick={() => setOpen(false)} className="font-serif text-5xl fade-up" style={{ "--d": `${i * 60}ms` }}>
                {item.label}
              </a>
            ) : (
              <Link key={item.label} to={item.to} className="font-serif text-5xl fade-up" style={{ "--d": `${i * 60}ms` }}>
                {item.label}
              </Link>
            )
          )}
        </nav>
      )}
    </header>
  );
}
