"use client";

import { createElement, FormEvent, useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Briefcase, Clock, Code2, Database, Handshake, Laptop, MapPin, MessageCircle, Send, Smartphone } from "lucide-react";
import { SOCIAL_LINKS } from "@/config";
import { fill, useI18n } from "@/i18n";
import { SOCIAL_KEYS, SocialIcon } from "./Icons";

const TOPIC_ICONS = [Handshake, Briefcase, Laptop, MessageCircle];
const FOCUS_ICONS = [Code2, Database, Smartphone];
const STACK = ["Laravel", "PostgreSQL", "Flutter", "ESP32", "Next.js", "PHP", "IoT", "Git", "Figma", "Python"];

const LABEL = "mb-2 block text-xs font-semibold uppercase tracking-wider text-muted";
const MAX = 600;

// Animasi dibuat dengan CSS murni dan otomatis berhenti untuk pengunjung yang mengaktifkan "reduced motion".
const CSS = `
@property --ang{syntax:"<angle>";inherits:false;initial-value:0deg}
.c-blob{animation:c-float 14s ease-in-out infinite}
.c-blob.b{animation-duration:19s;animation-direction:reverse}
@keyframes c-float{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(40px,-30px) scale(1.15)}}
.c-border{background:conic-gradient(from var(--ang),var(--accent),transparent 25%,#a78bfa 50%,transparent 75%,var(--accent));animation:c-spin 7s linear infinite}
@keyframes c-spin{to{--ang:360deg}}
.c-grad{background-size:200% auto;animation:c-shift 6s linear infinite}
@keyframes c-shift{to{background-position:200% center}}
.c-shine{position:relative;overflow:hidden}
.c-shine::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.35) 50%,transparent 65%);transform:translateX(-120%);animation:c-sheen 3.6s ease-in-out infinite}
@keyframes c-sheen{0%,55%{transform:translateX(-120%)}100%{transform:translateX(120%)}}
.c-marquee{overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.c-track{display:flex;width:max-content;animation:c-run 32s linear infinite}
@keyframes c-run{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.c-blob,.c-border,.c-grad,.c-shine::after,.c-track{animation:none}}
`;

export default function Contact() {
  const { t, lang } = useI18n();
  const c = t.contact;
  const [topic, setTopic] = useState(0);
  const [msg, setMsg] = useState("");
  const [time, setTime] = useState("");

  // Jam setempat (WIB) ditulis di browser supaya tidak berbeda dengan hasil render server.
  useEffect(() => {
    const locale = lang === "id" ? "id-ID" : lang === "de" ? "de-DE" : "en-GB";
    const tick = () => setTime(new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" }).format(new Date()));
    tick();
    const timer = setInterval(tick, 30000);
    return () => clearInterval(timer);
  }, [lang]);

  // Tanpa backend: formulir membuka aplikasi email pengunjung dengan pesan yang sudah terisi.
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent(fill(c.subject, { topic: c.topics[topic], name: String(d.get("nama")) }));
    const body = encodeURIComponent(`${d.get("pesan")}\n\n${c.greet}\n${d.get("nama")}\n${d.get("email")}`);
    window.location.href = `${SOCIAL_LINKS.email.url}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="relative isolate overflow-hidden rounded-3xl border border-line bg-card">
      <style>{CSS}</style>

      {/* Latar: cahaya bergerak + kisi tipis */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="c-blob absolute -left-24 -top-28 h-80 w-80 rounded-full bg-accent/25 blur-3xl" />
        <div className="c-blob b absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(var(--fg)_1px,transparent_1px),linear-gradient(90deg,var(--fg)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_30%_30%,#000,transparent_70%)]" />
      </div>

      <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:p-14">
        {/* Kiri: sapaan, fokus, tautan sosial */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-3.5 py-1.5 text-xs font-medium backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {c.badge}
            </span>
            <span className="inline-flex items-center gap-3 rounded-full border border-line bg-bg/60 px-3.5 py-1.5 font-mono text-xs text-muted backdrop-blur">
              <span className="inline-flex items-center gap-1.5"><MapPin size={12} aria-hidden />Jambi, ID</span>
              {time && <span className="inline-flex items-center gap-1.5" title={c.localTime}><Clock size={12} aria-hidden />{time} WIB</span>}
            </span>
          </div>

          <h3 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
            {c.h1}{" "}
            <span className="c-grad bg-gradient-to-r from-accent via-violet-400 to-accent bg-clip-text text-transparent">{c.h2}</span>
          </h3>
          <p className="mt-5 max-w-lg leading-relaxed text-muted">{c.intro}</p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {c.focus.map(({ title, text }, i) => (
              <li key={title} className="group rounded-2xl border border-line bg-bg/50 p-4 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg hover:shadow-accent/10">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-on">
                  {createElement(FOCUS_ICONS[i], { size: 18 })}
                </span>
                <p className="mt-3 text-sm font-semibold">{title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>

          <p className={`${LABEL} mt-9`}>{c.findMe}</p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {SOCIAL_KEYS.map((k) => {
              const s = SOCIAL_LINKS[k];
              return (
                <a
                  key={k}
                  href={s.url}
                  target={k === "email" ? undefined : "_blank"}
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-line bg-bg/50 p-3 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-lg hover:shadow-accent/10"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line text-fg transition group-hover:border-accent group-hover:bg-accent group-hover:text-on">
                    <SocialIcon name={k} size={18} />
                  </span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block text-sm font-semibold">{s.label}</span>
                    <span className="block truncate text-xs text-muted">{k === "email" ? t.common.sendEmail : s.handle}</span>
                  </span>
                  <ArrowUpRight size={16} className="shrink-0 text-muted opacity-0 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent group-hover:opacity-100" aria-hidden />
                </a>
              );
            })}
          </div>
        </div>

        {/* Kanan: formulir dengan bingkai gradasi berputar */}
        <div className="c-border self-start rounded-3xl p-px shadow-2xl shadow-accent/10">
          <form onSubmit={send} className="flex flex-col gap-6 rounded-[calc(1.5rem-1px)] bg-card/95 p-6 backdrop-blur-xl sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent text-on shadow-lg shadow-accent/30"><Send size={20} aria-hidden /></span>
              <div>
                <h4 className="text-xl font-bold">{c.formTitle}</h4>
                <p className="mt-1 text-sm text-muted">{c.formIntro}</p>
              </div>
            </div>

            <fieldset>
              <legend className={LABEL}>{c.topic}</legend>
              <div className="flex flex-wrap gap-2">
                {c.topics.map((label, i) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={topic === i}
                    onClick={() => setTopic(i)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition duration-200 ${topic === i ? "border-accent bg-accent font-semibold text-on shadow-md shadow-accent/25" : "border-line text-muted hover:-translate-y-0.5 hover:border-accent/60 hover:text-fg"}`}
                  >
                    {createElement(TOPIC_ICONS[i], { size: 14 })}
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="c-nama" className={LABEL}>{c.name}</label>
                <input id="c-nama" name="nama" required autoComplete="name" placeholder={c.namePh} className="field" />
              </div>
              <div>
                <label htmlFor="c-email" className={LABEL}>{c.email}</label>
                <input id="c-email" name="email" type="email" required autoComplete="email" placeholder={c.emailPh} className="field" />
              </div>
            </div>

            <div>
              <div className="flex items-end justify-between">
                <label htmlFor="c-pesan" className={LABEL}>{c.message}</label>
                <span className="mb-2 font-mono text-xs text-muted">{msg.length}/{MAX}</span>
              </div>
              <textarea
                id="c-pesan"
                name="pesan"
                required
                rows={5}
                maxLength={MAX}
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder={c.msgPh}
                className="field resize-none"
              />
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-line" aria-hidden>
                <div className="h-full rounded-full bg-gradient-to-r from-accent to-violet-400 transition-all duration-300" style={{ width: `${(msg.length / MAX) * 100}%` }} />
              </div>
            </div>

            <button className="btn c-shine group justify-center rounded-2xl py-4 text-base shadow-lg shadow-accent/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/40">
              <Send size={16} aria-hidden />
              {c.send}
              <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden />
            </button>
          </form>
        </div>
      </div>

      {/* Pita teknologi berjalan */}
      <div className="c-marquee border-t border-line bg-bg/40 py-4" aria-hidden>
        <div className="c-track font-mono text-sm text-muted">
          {[...STACK, ...STACK].map((s, i) => (
            <span key={i} className="mx-5 inline-flex items-center gap-5">{s}<span className="text-accent">✦</span></span>
          ))}
        </div>
      </div>
    </div>
  );
}