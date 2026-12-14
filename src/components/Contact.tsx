"use client";

import { FormEvent, useEffect, useState } from "react";
import { Check, Copy, Send } from "lucide-react";
import { SOCIAL_LINKS } from "@/config";

const TOPICS = ["Kolaborasi proyek", "Magang / pekerjaan", "Freelance", "Sekadar menyapa"];

export default function Contact() {
  const [toast, setToast] = useState("");
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email.handle);
      setCopied(true);
      setToast("Email berhasil disalin!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setToast("Gagal menyalin. Salin email secara manual.");
    }
  };

  // Tanpa backend: formulir membuka aplikasi email pengunjung.
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`[${topic}] Pesan dari ${d.get("nama")}`);
    const body = encodeURIComponent(`${d.get("pesan")}\n\nBalas ke: ${d.get("email")}`);
    window.location.href = `${SOCIAL_LINKS.email.url}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="box relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-accent opacity-10 blur-3xl" />
      <div className="relative grid lg:grid-cols-[0.85fr_1.15fr]">
        <div className="flex flex-col gap-5 border-b border-line p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Terbuka untuk proyek &amp; kerja sama
          </span>

          <div>
            <h3 className="text-2xl font-bold leading-snug sm:text-3xl">Punya ide atau peluang? Ayo ngobrol.</h3>
            <p className="mt-3 text-muted">
              Ceritakan singkat kebutuhanmu, entah itu web, basis data, aplikasi mobile, atau IoT. Pesanmu akan masuk langsung ke email saya.
            </p>
          </div>

          <div className="mt-auto rounded-xl border border-line p-4">
            <p className="text-xs uppercase tracking-wider text-muted">Email langsung</p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <a href={SOCIAL_LINKS.email.url} className="break-all font-mono text-sm text-accent hover:underline">
                {SOCIAL_LINKS.email.handle}
              </a>
              <button type="button" onClick={copy} className="btn">
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Tersalin" : "Salin"}
              </button>
            </div>
          </div>
        </div>

        <form onSubmit={send} className="flex flex-col gap-4 p-6 sm:p-8">
          <fieldset>
            <legend className="mb-2 text-sm text-muted">Topik pesan</legend>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={topic === t}
                  onClick={() => setTopic(t)}
                  className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
                    topic === t ? "border-accent bg-accent font-semibold text-on" : "border-line text-muted hover:border-accent hover:text-accent"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <input name="nama" required placeholder="Nama" aria-label="Nama" className="field" />
            <input name="email" type="email" required placeholder="Email" aria-label="Email" className="field" />
          </div>
          <textarea name="pesan" required rows={6} placeholder="Tulis pesanmu di sini..." aria-label="Pesan" className="field flex-1 resize-none" />
          <button className="btn justify-center py-3">
            <Send size={15} />
            Kirim lewat email
          </button>
        </form>
      </div>
      <p role="status" className={`fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-fg px-4 py-2 text-sm text-bg ${toast ? "" : "hidden"}`}>{toast}</p>
    </div>
  );
}
