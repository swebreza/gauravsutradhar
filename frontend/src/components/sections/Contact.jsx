import React, { useState } from "react";
import { Mail, Phone, MapPin, ArrowRight, Send, Linkedin } from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "../../mock";
import { useMode } from "../../context/ModeContext";

export default function Contact() {
  const { isHiring } = useMode();
  const [form, setForm] = useState({ name: "", email: "", company: "", topic: isHiring ? "role" : "project", message: "" });
  const [loading, setLoading] = useState(false);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill name, email and a short message.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const stored = JSON.parse(localStorage.getItem("gs_leads") || "[]");
      stored.unshift({ ...form, ts: new Date().toISOString() });
      localStorage.setItem("gs_leads", JSON.stringify(stored.slice(0, 50)));
      toast.success("Message saved locally. Gourav will reach out shortly.");
      setForm({ name: "", email: "", company: "", topic: isHiring ? "role" : "project", message: "" });
      setLoading(false);
    }, 700);
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36 max-w-7xl mx-auto px-6 sm:px-8 scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 glass rounded-3xl p-10 flex flex-col">
          <p className="font-mono-label text-[10px] text-[#9aaeff] mb-5">— Let's talk</p>
          <h2 className="font-display font-bold text-white text-4xl sm:text-5xl tracking-tight leading-[1.05]">
            {isHiring ? "Pitch a role." : "Build something cinematic."}
          </h2>
          <p className="text-white/55 mt-5 text-[15px] leading-relaxed">
            {isHiring
              ? "Recruiters & hiring managers — share role details, compensation range and timeline. Expect a reply within 24 hours."
              : "Founders, agencies, marketers — tell me about your brand, the problem and rough timeline. I'll come back with a strategy."}
          </p>
          <div className="mt-10 space-y-4">
            <ContactRow icon={Mail} label="Email" value={PROFILE.email} href={`mailto:${PROFILE.email}`} />
            <ContactRow icon={Phone} label="Phone" value={`${PROFILE.phonePrimary} · ${PROFILE.phoneSecondary}`} href={`tel:${PROFILE.phonePrimary.replace(/\s/g, "")}`} />
            <ContactRow icon={Linkedin} label="LinkedIn" value="/in/gourav-sutradhar" href={PROFILE.linkedin} external />
            <ContactRow icon={MapPin} label="Based in" value={PROFILE.location} />
          </div>
        </div>

        <form
          onSubmit={submit}
          className="lg:col-span-7 glass rounded-3xl p-10 flex flex-col gap-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Your name" value={form.name} onChange={(v) => update("name", v)} placeholder="Aarav Mehta" />
            <Field label="Email" type="email" value={form.email} onChange={(v) => update("email", v)} placeholder="you@brand.com" />
          </div>
          <Field label="Company / Brand" value={form.company} onChange={(v) => update("company", v)} placeholder="Acme Studios" />

          <div>
            <label className="font-mono-label text-[10px] text-white/45 mb-2 block">I'm reaching out about</label>
            <div className="flex flex-wrap gap-2">
              {[
                { id: "role", label: "Full-time role" },
                { id: "project", label: "Freelance project" },
                { id: "retainer", label: "Monthly retainer" },
                { id: "other", label: "Something else" },
              ].map((opt) => (
                <button
                  type="button"
                  key={opt.id}
                  onClick={() => update("topic", opt.id)}
                  className={`text-[11px] font-mono-label rounded-full px-4 py-2 border transition-all ${
                    form.topic === opt.id
                      ? "bg-white text-black border-white"
                      : "border-white/10 text-white/60 hover:text-white hover:border-white/30"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="font-mono-label text-[10px] text-white/45 mb-2 block">Tell me a bit more</label>
            <textarea
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              rows={5}
              placeholder="Project, role details, timeline, references..."
              className="w-full rounded-2xl bg-white/[0.03] border border-white/10 focus:border-[#2e5bff]/60 focus:bg-white/[0.05] outline-none px-4 py-3 text-white placeholder:text-white/30 text-sm transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 inline-flex items-center justify-center gap-2 bg-white text-black font-bold text-sm px-6 py-4 rounded-full hover:scale-[1.01] transition-transform disabled:opacity-60"
          >
            {loading ? "Sending..." : (<>Send message <Send className="w-4 h-4" /></>)}
          </button>
          <p className="text-[11px] text-white/35 font-mono-label">
            By submitting you agree your details will be used to respond to your enquiry.
          </p>
        </form>
      </div>
    </section>
  );
}

function Field({ label, value, onChange, type = "text", placeholder }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-mono-label text-[10px] text-white/45">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="rounded-2xl bg-white/[0.03] border border-white/10 focus:border-[#2e5bff]/60 focus:bg-white/[0.05] outline-none px-4 py-3 text-white placeholder:text-white/30 text-sm transition-all"
      />
    </label>
  );
}

function ContactRow({ icon: Icon, label, value, href, external }) {
  const inner = (
    <div className="flex items-center gap-4 group">
      <span className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center bg-white/[0.03] group-hover:bg-white/[0.06] transition-colors">
        <Icon className="w-4 h-4 text-white" />
      </span>
      <div>
        <p className="font-mono-label text-[10px] text-white/40">{label}</p>
        <p className="text-white text-sm">{value}</p>
      </div>
    </div>
  );
  if (!href) return inner;
  return (
    <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
      {inner}
    </a>
  );
}
