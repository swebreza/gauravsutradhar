import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, Linkedin, ArrowUpRight } from "lucide-react";
import { PROFILE } from "../mock";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/5 bg-[#050505] mt-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2e5bff] to-[#0a1a55] flex items-center justify-center text-white font-display font-extrabold text-base">
              {PROFILE.initials}
            </span>
            <span className="font-display font-extrabold uppercase tracking-tight text-white text-base">
              {PROFILE.name}
            </span>
          </div>
          <h3 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-[1.05] tracking-tight max-w-xl">
            Have a brief, a brand, or a role?
          </h3>
          <p className="text-white/55 max-w-md text-[15px] leading-relaxed">
            Reach out for full-time opportunities, retainers, ad films, brand storytelling —
            or just to talk through a problem worth solving.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="glass rounded-full px-5 py-3 text-sm text-white hover:bg-white/10 transition-colors flex items-center gap-2"
            >
              <Mail className="w-4 h-4" /> {PROFILE.email}
            </a>
            <a
              href={`tel:${PROFILE.phonePrimary.replace(/\s/g, "")}`}
              className="glass rounded-full px-5 py-3 text-sm text-white hover:bg-white/10 transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4" /> {PROFILE.phonePrimary}
            </a>
          </div>
        </div>

        <div className="lg:col-span-3">
          <p className="font-mono-label text-[10px] text-white/40 mb-5">Navigate</p>
          <ul className="space-y-3 text-[15px]">
            <FooterLink to="/works" label="Selected Work" />
            <FooterLink to="/services" label="Services & Pricing" />
            <FooterLink to="/about" label="About" />
            <FooterLink to="/#contact" label="Contact" />
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="font-mono-label text-[10px] text-white/40 mb-5">Elsewhere</p>
          <ul className="space-y-3 text-[15px]">
            <FooterExternal href={PROFILE.linkedin} label="LinkedIn" />
            <FooterExternal href="#" label="Vimeo" />
            <FooterExternal href="#" label="Instagram" />
            <FooterExternal href="#" label="YouTube" />
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono-label text-white/40">
          <p>© {year} Gourav Sutradhar · All rights reserved</p>
          <p className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Available for select roles & retainers
          </p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ to, label }) {
  return (
    <li>
      <Link
        to={to}
        className="text-white/70 hover:text-white inline-flex items-center gap-1.5 group transition-colors"
      >
        {label}
        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
      </Link>
    </li>
  );
}

function FooterExternal({ href, label }) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-white/70 hover:text-white inline-flex items-center gap-1.5 group transition-colors"
      >
        {label}
        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </a>
    </li>
  );
}
