"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Download, Globe, Moon, Sun } from "lucide-react";
import { PROFILE } from "@/config";
import { LANGS, useI18n } from "@/i18n";

const NAV = ["tentang", "keahlian", "pendidikan", "proyek", "pengalaman", "sertifikat", "kontak"];
// Garis aktif muncul saat bagian sudah melewati batas ini dari atas layar (px).
const OFFSET = 140;

function LanguageMenu() {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [open]);

  const current = LANGS.find((l) => l.code === lang)!;
  return (
    <div ref={box} className="relative ml-auto md:ml-0">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-haspopup="menu" aria-expanded={open} aria-label={`${t.common.changeLanguage}: ${current.name}`} className="box flex h-9 items-center gap-1.5 px-2.5 text-xs font-semibold transition-colors hover:text-accent">
        <Globe size={15} aria-hidden />
        {current.short}
      </button>
      {open && (
        <ul role="menu" className="absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-xl border border-line bg-card p-1 shadow-xl">
          {LANGS.map((l) => (
            <li key={l.code} role="none">
              <button
                type="button"
                role="menuitemradio"
                aria-checked={l.code === lang}
                lang={l.code}
                onClick={() => { setLang(l.code); setOpen(false); }}
                className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 hover:text-accent ${l.code === lang ? "font-semibold text-accent" : ""}`}
              >
                <span>{l.name}</span>
                {l.code === lang ? <Check size={14} aria-hidden /> : <span className="font-mono text-xs text-muted">{l.short}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Navbar() {
  const { t } = useI18n();
  const [active, setActive] = useState("");
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ids = NAV;
    const update = () => {
      // Di paling bawah halaman, bagian terakhir selalu dianggap aktif.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        setActive(ids[ids.length - 1]);
        return;
      }
      // Bagian di luar menu (misalnya GitHub) ikut menandai menu terakhir yang sudah dilewati.
      let current = "";
      document.querySelectorAll<HTMLElement>("main section[id]").forEach((s) => {
        if (s.getBoundingClientRect().top <= OFFSET && ids.includes(s.id)) current = s.id;
      });
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Di HP menu bisa digeser ke samping; menu aktif dibawa ke tengah agar selalu terlihat.
  useEffect(() => {
    const box = strip.current;
    const el = box?.querySelector<HTMLElement>("[aria-current]");
    if (!box || !el) return;
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  const toggle = () => {
    const light = document.documentElement.classList.toggle("light");
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch {}
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 px-5 py-3">
        <a href="#top" className="font-mono text-lg font-bold text-accent">{PROFILE.initials}_</a>
        <div ref={strip} className="relative order-last -mx-5 flex w-[calc(100%+2.5rem)] gap-6 overflow-x-auto px-5 pb-1.5 pt-3 text-sm text-muted [scrollbar-width:none] md:order-none md:mx-0 md:ml-auto md:w-auto md:overflow-visible md:px-0 md:pb-0 md:pt-0 [&::-webkit-scrollbar]:hidden">
          {NAV.map((id) => {
            const on = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={on ? "location" : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 transition-colors hover:text-accent ${on ? "font-semibold text-accent" : ""}`}
              >
                {t.nav[id]}
                {on && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)] md:-bottom-[18px]"
                  />
                )}
              </a>
            );
          })}
        </div>
        <LanguageMenu />
        <button onClick={toggle} aria-label={t.common.themeToggle} className="box p-2">
          <Sun size={16} className="light:hidden" />
          <Moon size={16} className="hidden light:block" />
        </button>
        <a href={PROFILE.cv} download className="btn"><Download size={15} />{t.common.cv}</a>
      </nav>
    </header>
  );
}