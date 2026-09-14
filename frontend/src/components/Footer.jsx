import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PROFILE } from "../content/site";
import Reveal from "./Reveal";

const tel = (n) => `tel:${n.replace(/[^\d+]/g, "")}`;
const TOPICS = ["A project", "Full-time role", "Collaboration", "Something else"];

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const socials = PROFILE.socials.filter((s) => s.href);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="relative mt-32 md:mt-44 scroll-mt-20 overflow-hidden border-t border-line">
      {/* Photo dissolving into the page behind the form */}
      {PROFILE.footerImage && (
        <div className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[58%]" aria-hidden="true">
          <img
            src={PROFILE.footerImage}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[50%_30%] opacity-25 md:opacity-50 [mask-image:linear-gradient(to_right,transparent,black_55%),linear-gradient(to_bottom,transparent,black_22%,black_65%,transparent)] [mask-composite:intersect] [-webkit-mask-composite:source-in]"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(227,164,98,0.10),transparent_60%)]" />
        </div>
      )}

      <div className="container-x relative pt-24 md:pt-32 pb-12">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          {/* Left: invitation and direct details */}
          <div className="lg:col-span-6 flex flex-col">
            <Reveal>
              <p className="eyebrow mb-6 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber rec-blink" /> Contact · {PROFILE.availability}
              </p>
              <h2 className="font-serif text-[clamp(2.75rem,6.4vw,6rem)] leading-[0.96] tracking-tight">
                Have a story to tell? <span className="italic text-dim">Let’s frame it.</span>
              </h2>
              <p className="mt-6 max-w-md text-[16px] leading-relaxed text-dim">
                Brand films, reels, motion design or a full-time role — tell me what you’re making and I’ll get back to you.
              </p>
            </Reveal>

            <Reveal delay={120} as="dl" className="mt-12 lg:mt-auto lg:pt-16 divide-y divide-line border-y border-line">
              <Row label="Email" action={<button type="button" onClick={copyEmail} className="eyebrow hover:text-paper transition-colors" aria-live="polite">{copied ? "Copied ✓" : "Copy"}</button>}>
                <a href={`mailto:${PROFILE.email}`} className="link-u [overflow-wrap:anywhere]">{PROFILE.email}</a>
              </Row>
              {PROFILE.phone && (
                <Row label="Phone">
                  <a href={tel(PROFILE.phone)} className="link-u">{PROFILE.phone}</a>
                </Row>
              )}
              {socials.length > 0 && (
                <Row label="Elsewhere">
                  <span className="flex flex-wrap gap-x-5">
                    {socials.map((s) => (
                      <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="link-u">{s.label} ↗</a>
                    ))}
                  </span>
                </Row>
              )}
              <Row label="Based in">{PROFILE.location}</Row>
            </Reveal>
          </div>

          {/* Right: enquiry form over the photo */}
          <Reveal delay={200} className="lg:col-span-5 lg:col-start-8 lg:mt-24">
            <ContactForm />
          </Reveal>
        </div>

        <div className="mt-24 md:mt-32 pt-8 border-t border-line flex flex-col sm:flex-row gap-4 justify-between text-[13px] text-faint">
          <p>© {new Date().getFullYear()} {PROFILE.name}</p>
          <nav className="flex flex-wrap gap-6">
            <Link to="/library" className="link-u hover:text-paper">Library</Link>
            <Link to="/experience" className="link-u hover:text-paper">Experience</Link>
            <Link to="/about" className="link-u hover:text-paper">About</Link>
            <a href="#top" className="link-u hover:text-paper">Back to top ↑</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

function Row({ label, action, children }) {
  return (
    <div className="grid gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4">
      <dt className="sm:col-span-3 eyebrow flex items-baseline gap-3">
        {label}
        {action}
      </dt>
      <dd className="sm:col-span-9 text-[clamp(1.05rem,1.5vw,1.2rem)] text-paper">{children}</dd>
    </div>
  );
}

function ContactForm() {
  const empty = { name: "", email: "", company: "", topic: TOPICS[0], message: "", _honey: "" };
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (form._honey) return; // bots fill the hidden field
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || form.message.trim().length < 10) {
      setStatus("error");
      setError("Please add your name, a valid email and a short message.");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch(PROFILE.contactFormEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company || "—",
          topic: form.topic,
          message: form.message,
          _replyto: form.email,
          _subject: `Portfolio enquiry: ${form.topic} — ${form.name}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== "true") throw new Error(data.message || "Send failed");
      setStatus("sent");
      setForm(empty);
    } catch {
      setStatus("error");
      setError("Couldn’t send right now — please email me directly.");
    }
  };

  if (status === "sent") {
    return (
      <div className="border border-line bg-ink/75 backdrop-blur-md p-8 md:p-10 page-in" role="status">
        <p className="eyebrow text-amber">Message sent</p>
        <p className="mt-4 font-serif text-[clamp(1.8rem,2.6vw,2.4rem)] leading-tight">Thank you — it’s in my inbox.</p>
        <p className="mt-3 text-dim">I’ll reply to the email you shared.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-8 link-u text-[15px] text-paper">Send another →</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="border border-line bg-ink/85 backdrop-blur-md p-6 sm:p-8 md:p-10 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)]">
      <div className="flex items-baseline justify-between gap-4">
        <p className="eyebrow">Send a message</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">Straight to my inbox</p>
      </div>

      <fieldset className="mt-7">
        <legend className="sr-only">I’m reaching out about</legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <label key={t} className={`cursor-pointer border px-3.5 py-1.5 text-[13px] transition-colors duration-300 ${form.topic === t ? "border-amber/70 bg-amber/10 text-paper" : "border-line text-dim hover:border-paper/40 hover:text-paper"}`}>
              <input type="radio" name="topic" value={t} checked={form.topic === t} onChange={set("topic")} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-x-6 sm:grid-cols-2">
        <Field label="Name" value={form.name} onChange={set("name")} autoComplete="name" required />
        <Field label="Email" type="email" value={form.email} onChange={set("email")} autoComplete="email" required />
      </div>
      <Field label="Company / brand (optional)" value={form.company} onChange={set("company")} autoComplete="organization" />
      <Field label="Tell me about it" value={form.message} onChange={set("message")} textarea required />

      {/* Honeypot: hidden from people, tempting to bots */}
      <input type="text" name="_honey" value={form._honey} onChange={set("_honey")} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className={`text-[13px] ${status === "error" ? "text-rec" : "text-faint"}`} role={status === "error" ? "alert" : undefined}>
          {status === "error" ? (
            <>
              {error}{" "}
              {error.startsWith("Couldn’t") && <a href={`mailto:${PROFILE.email}`} className="link-u text-paper">{PROFILE.email}</a>}
            </>
          ) : (
            "Your details are only used to reply to you."
          )}
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center gap-3 border border-paper/40 px-6 py-3 text-[15px] text-paper transition-colors duration-500 hover:border-amber hover:bg-amber hover:text-ink disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
          <span className="transition-transform duration-500 ease-cine group-hover:translate-x-1" aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}

function Field({ label, textarea, className = "", ...props }) {
  const base = "peer mt-2 w-full border-0 border-b border-line bg-transparent pb-2.5 text-[16px] text-paper outline-none transition-colors duration-300 placeholder:text-faint/60 focus:border-amber";
  return (
    <label className={`mt-6 block ${className}`}>
      <span className="eyebrow">{label}</span>
      {textarea ? <textarea rows={4} className={`${base} resize-none`} {...props} /> : <input className={base} {...props} />}
    </label>
  );
}
