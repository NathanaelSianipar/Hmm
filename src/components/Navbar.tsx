"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Download, Moon, Sun } from "lucide-react";
import { PROFILE } from "@/config";

const NAV = ["Tentang", "Keahlian", "Pendidikan", "Proyek", "Pengalaman", "Sertifikat", "Kontak"];
// Garis aktif muncul saat bagian sudah melewati batas ini dari atas layar (px).
const OFFSET = 140;

export default function Navbar() {
  const [active, setActive] = useState("");
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ids = NAV.map((n) => n.toLowerCase());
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
          {NAV.map((n) => {
            const id = n.toLowerCase();
            const on = active === id;
            return (
              <a
                key={n}
                href={`#${id}`}
                aria-current={on ? "location" : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 transition-colors hover:text-accent ${on ? "font-semibold text-accent" : ""}`}
              >
                {n}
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
        <button onClick={toggle} aria-label="Ganti tema terang/gelap" className="box ml-auto p-2 md:ml-0">
          <Sun size={16} className="light:hidden" />
          <Moon size={16} className="hidden light:block" />
        </button>
        <a href={PROFILE.cv} download className="btn"><Download size={15} />CV</a>
      </nav>
    </header>
  );
}
