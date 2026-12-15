"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, Briefcase, Code2, Database, Handshake, Laptop, MessageCircle, Send, Smartphone } from "lucide-react";
import { SOCIAL_LINKS } from "@/config";

const TOPICS = [
  { label: "Kolaborasi proyek", Icon: Handshake },
  { label: "Magang / pekerjaan", Icon: Briefcase },
  { label: "Freelance", Icon: Laptop },
  { label: "Pertanyaan umum", Icon: MessageCircle },
];

const FOCUS = [
  { Icon: Code2, title: "Pengembangan web", text: "Aplikasi web full-stack, dari antarmuka sampai server." },
  { Icon: Database, title: "Basis data & data", text: "Perancangan database, query, dan analisis data." },
  { Icon: Smartphone, title: "Mobile & IoT", text: "Aplikasi Flutter dan perangkat terhubung berbasis ESP32." },
];

const LABEL = "mb-2 block text-xs font-semibold uppercase tracking-wider text-muted";
const MAX = 600;

export default function Contact() {
  const [topic, setTopic] = useState(TOPICS[0].label);
  const [msg, setMsg] = useState("");

  // Tanpa backend: formulir membuka aplikasi email pengunjung dengan pesan yang sudah terisi.
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`[${topic}] Pesan dari ${d.get("nama")}`);
    const body = encodeURIComponent(`${d.get("pesan")}\n\nSalam,\n${d.get("nama")}\n${d.get("email")}`);
    window.location.href = `${SOCIAL_LINKS.email.url}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="box relative overflow-hidden">
      <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
        {/* Panel kiri */}
        <div className="relative overflow-hidden border-b border-line p-7 sm:p-10 lg:border-b-0 lg:border-r">
          <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-16 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-3.5 py-1.5 text-xs font-medium backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Terbuka untuk peluang baru
            </span>

            <h3 className="mt-6 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Punya proyek atau peluang? <span className="text-accent">Mari kita bicarakan.</span>
            </h3>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              Ceritakan kebutuhan Anda dan saya akan menanggapinya lewat email. Pesan yang jelas dan ringkas akan membantu diskusi berjalan lebih cepat.
            </p>

            <ul className="mt-8 space-y-4">
              {FOCUS.map(({ Icon, title, text }) => (
                <li key={title} className="flex items-start gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-bg/60 text-accent backdrop-blur">
                    <Icon size={18} />
                  </span>
                  <span>
                    <span className="block font-semibold">{title}</span>
                    <span className="block text-sm text-muted">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Formulir */}
        <form onSubmit={send} className="flex flex-col gap-6 p-7 sm:p-10">
          <div>
            <h4 className="text-xl font-semibold">Kirim pesan</h4>
            <p className="mt-1 text-sm text-muted">Isi formulir di bawah. Pesan akan terbuka di aplikasi email Anda, siap dikirim.</p>
          </div>

          <fieldset>
            <legend className={LABEL}>Topik</legend>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map(({ label, Icon }) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={topic === label}
                  onClick={() => setTopic(label)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition ${topic === label ? "border-accent bg-accent/10 font-semibold text-accent" : "border-line text-muted hover:border-accent/60 hover:text-fg"}`}
                >
                  <Icon size={14} />
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="c-nama" className={LABEL}>Nama</label>
              <input id="c-nama" name="nama" required autoComplete="name" placeholder="Nama lengkap Anda" className="field" />
            </div>
            <div>
              <label htmlFor="c-email" className={LABEL}>Email</label>
              <input id="c-email" name="email" type="email" required autoComplete="email" placeholder="nama@email.com" className="field" />
            </div>
          </div>

          <div>
            <div className="flex items-end justify-between">
              <label htmlFor="c-pesan" className={LABEL}>Pesan</label>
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
              placeholder="Ceritakan singkat tentang proyek, peluang, atau pertanyaan Anda."
              className="field resize-none"
            />
          </div>

          <button className="btn group justify-center py-3.5 text-base transition hover:brightness-110">
            <Send size={16} />
            Kirim pesan
            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </button>
        </form>
      </div>
    </div>
  );
}
