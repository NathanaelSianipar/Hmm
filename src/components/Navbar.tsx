"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Download, Globe, Moon, Sun } from "lucide-react";
import { PROFILE } from "@/config";
import { LANGS, useI18n } from "@/i18n";

const NAV = ["tentang", "keahlian", "pendidikan", "proyek", "pengalaman", "sertifikat", "kontak"];
// Garis aktif muncul saat bagian sudah melewati batas ini dari atas layar (px).
const OFFSET = 140;

// Logo lettermark "NSS" (sama dengan yang digambar di Preloader). Warnanya mengikuti teks lewat currentColor.
const NSS_PATHS = [
  "M6.5 106V6.5L74 74V23H86V89H72L18.5 35.5V106Z",
  "M94.39 9.04C90.06 7.06 85.13 6.00 80.00 6.00C64.37 6.00 49.50 16.22 49.50 31.50C49.50 50.57 66.62 56.47 77.50 61.45C90.62 67.47 98.50 70.57 98.50 80.50C98.50 86.82 91.37 94.00 80.00 94.00C68.63 94.00 61.50 86.82 61.50 80.50L49.50 80.50C49.50 95.78 64.37 106.00 80.00 106.00C95.63 106.00 110.50 95.78 110.50 80.50C110.50 61.43 93.38 55.53 82.50 50.55C69.38 44.53 61.50 41.43 61.50 31.50C61.50 25.18 68.63 18.00 80.00 18.00C83.47 18.00 86.74 18.74 89.41 19.96Z",
  "M153.50 31.50C153.50 16.22 138.63 6.00 123.00 6.00C107.37 6.00 92.50 16.22 92.50 31.50C92.50 50.57 109.62 56.47 120.50 61.45C133.62 67.47 141.50 70.57 141.50 80.50C141.50 86.82 134.37 94.00 123.00 94.00C119.53 94.00 116.26 93.26 113.59 92.04L108.61 102.96C112.94 104.94 117.87 106.00 123.00 106.00C138.63 106.00 153.50 95.78 153.50 80.50C153.50 61.43 136.38 55.53 125.50 50.55C112.38 44.53 104.50 41.43 104.50 31.50C104.50 25.18 111.63 18.00 123.00 18.00C134.37 18.00 141.50 25.18 141.50 31.50Z",
];
function NssLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 112" className={className} fill="currentColor" aria-hidden focusable="false">
      {NSS_PATHS.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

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
        <a href="#top" aria-label={`${PROFILE.name} - Home`} className="inline-flex items-center text-fg transition-colors hover:text-accent">
          <NssLogo className="h-7 w-auto" />
        </a>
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