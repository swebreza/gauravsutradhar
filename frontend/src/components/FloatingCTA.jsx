import React, { useState } from "react";
import { MessageCircle, Phone, X, ArrowUpRight } from "lucide-react";
import { PROFILE } from "../mock";

export default function FloatingCTA() {
  const [open, setOpen] = useState(false);
  const waNumber = PROFILE.whatsapp.replace(/[^0-9]/g, "");
  const waMessage = encodeURIComponent(
    "Hi Gourav, I came across your portfolio and wanted to talk about a project / role."
  );

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {open && (
        <div className="animate-fade-up flex flex-col gap-2">
          <a
            href={`https://wa.me/${waNumber}?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-strong rounded-full pl-4 pr-5 py-3 flex items-center gap-3 text-white text-sm hover:bg-white/10 transition-colors"
          >
            <span className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
              <MessageCircle className="w-4 h-4 text-emerald-300" />
            </span>
            <span className="font-medium">WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-white/60" />
          </a>
          <a
            href={`tel:${PROFILE.phonePrimary.replace(/\s/g, "")}`}
            className="glass-strong rounded-full pl-4 pr-5 py-3 flex items-center gap-3 text-white text-sm hover:bg-white/10 transition-colors"
          >
            <span className="w-8 h-8 rounded-full bg-[#2e5bff]/20 border border-[#2e5bff]/40 flex items-center justify-center">
              <Phone className="w-4 h-4 text-[#9aaeff]" />
            </span>
            <span className="font-medium">Call now</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-white/60" />
          </a>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-[#2e5bff] to-[#0a1a55] text-white flex items-center justify-center shadow-[0_10px_40px_-10px_rgba(46,91,255,0.7)] hover:scale-105 transition-transform"
        aria-label={open ? "Close quick contact" : "Open quick contact"}
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
      </button>
    </div>
  );
}
