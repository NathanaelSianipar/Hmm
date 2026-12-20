"use client";

import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/config";
import { fill, useI18n } from "@/i18n";
import { SocialRow } from "./Icons";

const LINKS = ["tentang", "keahlian", "pendidikan", "proyek", "pengalaman", "sertifikat", "kontak"];

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-10 border-t-2 border-accent bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="text-xl font-bold">{PROFILE.name}</p>
          <p className="mt-2 max-w-sm text-sm text-muted">{t.footer.desc}</p>
          <div className="mt-5"><SocialRow /></div>
        </div>
        <nav aria-label={t.footer.quick}>
          <h3 className="mb-3 font-semibold">{t.footer.quick}</h3>
          <ul className="grid grid-cols-2 gap-2 text-sm text-muted">
            {LINKS.map((l) => <li key={l}><a href={`#${l}`} className="hover:text-accent">{t.nav[l]}</a></li>)}
          </ul>
        </nav>
        <div>
          <h3 className="mb-3 font-semibold">{t.footer.collab}</h3>
          <p className="max-w-xs text-sm text-muted">{t.footer.collabText}</p>
          <a href="#kontak" className="btn mt-4">{t.footer.contactBtn}</a>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-sm text-muted max-md:pb-24">
          <p>{fill(t.footer.rights, { name: PROFILE.name })}</p>
          <a href="#" className="inline-flex items-center gap-1.5 hover:text-accent" aria-label={t.footer.top}>
            {t.footer.top} <ArrowUp size={14} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
