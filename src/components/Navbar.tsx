"use client";

import { Download, Moon, Sun } from "lucide-react";
import { PROFILE } from "@/config";

const NAV = ["Tentang", "Keahlian", "Pendidikan", "Proyek", "Pengalaman", "Sertifikat", "Kontak"];

export default function Navbar() {
  const toggle = () => {
    const light = document.documentElement.classList.toggle("light");
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch {}
  };
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 px-5 py-3">
        <a href="#top" className="font-mono text-lg font-bold text-accent">{PROFILE.initials}_</a>
        <div className="order-last flex w-full justify-between pt-3 text-xs text-muted md:order-none md:ml-auto md:w-auto md:gap-6 md:pt-0 md:text-sm">
          {NAV.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-accent">{n}</a>)}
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
