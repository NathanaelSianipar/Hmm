"use client";

import { FormEvent, useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { SOCIAL_KEYS, SocialIcon } from "./Icons";
import { SOCIAL_LINKS } from "@/config";

const TOPICS = ["Kolaborasi proyek", "Magang / pekerjaan", "Freelance", "Pertanyaan umum"];
const LABEL = "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted";

export default function Contact() {
  const [toast, setToast] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email.handle);
      setCopied(true);
      setToast("Email berhasil disalin");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setToast("Gagal menyalin. Salin email secara manual.");
    }
  };

  // Tanpa backend: formulir membuka aplikasi email pengunjung.
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`[${d.get("topik")}] Pesan dari ${d.get("nama")}`);
    const body = encodeURIComponent(`${d.get("pesan")}\n\nSalam,\n${d.get("nama")}\n${d.get("email")}`);
    window.location.href = `${SOCIAL_LINKS.email.url}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="box overflow-hidden">
      <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col border-b border-line p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Kontak</p>
          <h3 className="mt-2 text-2xl font-bold leading-snug sm:text-3xl">Mari terhubung</h3>
          <p className="mt-3 text-muted">
            Terbuka untuk peluang magang, pekerjaan, kolaborasi proyek, dan freelance di bidang pengembangan web, basis data, aplikasi mobile, dan IoT.
          </p>

          <ul className="mt-6 divide-y divide-line rounded-xl border border-line">
            {SOCIAL_KEYS.map((k) => {
              const l = SOCIAL_LINKS[k];
              const isMail = k === "email";
              return (
                <li key={k}>
                  <a
                    href={l.url}
                    target={isMail ? undefined : "_blank"}
                    rel="noreferrer"
                    className="group flex items-center gap-3 px-4 py-3 transition hover:bg-accent/5"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line text-muted transition group-hover:border-accent group-hover:text-accent">
                      <SocialIcon name={k} size={16} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">{l.label}</span>
                      <span className="block truncate text-sm text-muted">{l.handle}</span>
                    </span>
                    <ArrowUpRight size={16} className="shrink-0 text-muted transition group-hover:text-accent" aria-hidden />
                  </a>
                </li>
              );
            })}
          </ul>

          <button type="button" onClick={copy} className="mt-4 inline-flex w-fit items-center gap-2 text-sm text-muted transition hover:text-accent">
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? "Alamat email tersalin" : "Salin alamat email"}
          </button>
        </div>

        <form onSubmit={send} className="flex flex-col gap-4 p-6 sm:p-8">
          <div>
            <h4 className="text-lg font-semibold">Kirim pesan</h4>
            <p className="mt-1 text-sm text-muted">Pesan akan dibuka di aplikasi email Anda dan dikirim langsung ke alamat email saya.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="c-nama" className={LABEL}>Nama</label>
              <input id="c-nama" name="nama" required autoComplete="name" className="field" />
            </div>
            <div>
              <label htmlFor="c-email" className={LABEL}>Email</label>
              <input id="c-email" name="email" type="email" required autoComplete="email" className="field" />
            </div>
          </div>

          <div>
            <label htmlFor="c-topik" className={LABEL}>Topik</label>
            <select id="c-topik" name="topik" className="field bg-card">
              {TOPICS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div className="flex flex-1 flex-col">
            <label htmlFor="c-pesan" className={LABEL}>Pesan</label>
            <textarea id="c-pesan" name="pesan" required rows={6} className="field flex-1 resize-none" />
          </div>

          <button className="btn justify-center py-3">
            <Send size={15} />
            Kirim pesan
          </button>
        </form>
      </div>
      <p role="status" className={`fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-fg px-4 py-2 text-sm text-bg ${toast ? "" : "hidden"}`}>{toast}</p>
    </div>
  );
}
