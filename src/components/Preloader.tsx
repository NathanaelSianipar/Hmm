"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Preloader sinematik: logo "NSS" digambar lewat stroke, berubah menjadi isian solid,
 * lalu layar terbelah dua (atas & bawah) dan bergeser membuka halaman di bawahnya.
 *
 * Instalasi: npm install framer-motion   (sudah terpasang di proyek ini)
 * Pemasangan: lihat contoh di src/app/layout.tsx.
 */

// ---- Pengaturan -------------------------------------------------------------------------------
const EASE = [0.76, 0, 0.24, 1] as const; // cubic-bezier "expo in-out": mulus dan terasa mahal
const DRAW = 1.1; // detik: durasi menggambar tiap huruf
const STAGGER = 0.15; // detik: jeda antar huruf (N, lalu S, lalu S)
const FILL_AT = 1.25; // detik: mulai transisi ke isian solid (setelah huruf terakhir selesai digambar)
const FILL = 0.4; // detik: durasi transisi isian
const EXIT_AT = 1.75; // detik: layar mulai terbelah
const EXIT = 0.7; // detik: durasi geser tirai  -> total sekitar 2,45 detik
const SKIP_IF_SEEN = true; // true = tidak diputar lagi di sesi yang sama (sessionStorage)
const SESSION_KEY = "preloader-seen";

// Tiga path dari logo NSS (viewBox 0 0 160 112).
const PATHS = [
  "M6.5 106V6.5L74 74V23H86V89H72L18.5 35.5V106Z",
  "M94.39 9.04C90.06 7.06 85.13 6.00 80.00 6.00C64.37 6.00 49.50 16.22 49.50 31.50C49.50 50.57 66.62 56.47 77.50 61.45C90.62 67.47 98.50 70.57 98.50 80.50C98.50 86.82 91.37 94.00 80.00 94.00C68.63 94.00 61.50 86.82 61.50 80.50L49.50 80.50C49.50 95.78 64.37 106.00 80.00 106.00C95.63 106.00 110.50 95.78 110.50 80.50C110.50 61.43 93.38 55.53 82.50 50.55C69.38 44.53 61.50 41.43 61.50 31.50C61.50 25.18 68.63 18.00 80.00 18.00C83.47 18.00 86.74 18.74 89.41 19.96Z",
  "M153.50 31.50C153.50 16.22 138.63 6.00 123.00 6.00C107.37 6.00 92.50 16.22 92.50 31.50C92.50 50.57 109.62 56.47 120.50 61.45C133.62 67.47 141.50 70.57 141.50 80.50C141.50 86.82 134.37 94.00 123.00 94.00C119.53 94.00 116.26 93.26 113.59 92.04L108.61 102.96C112.94 104.94 117.87 106.00 123.00 106.00C138.63 106.00 153.50 95.78 153.50 80.50C153.50 61.43 136.38 55.53 125.50 50.55C112.38 44.53 104.50 41.43 104.50 31.50C104.50 25.18 111.63 18.00 123.00 18.00C134.37 18.00 141.50 25.18 141.50 31.50Z",
];

// Warna mengikuti tema situs. Situs ini memakai class "light" pada <html> (diset oleh skrip di <head> sebelum
// halaman tampil, jadi tidak ada kilatan tema yang salah). Default = gelap.
// Kalau memakai next-themes (attribute="class"), cukup tukar selektornya:  .pl-root = terang, .dark .pl-root = gelap.
const CSS = `
.pl-root{--pl-bg:#0D1117;--pl-fg:#F8F9FA}
:root.light .pl-root{--pl-bg:#F8F9FA;--pl-fg:#111111}
html[data-preloader="seen"] .pl-root{display:none}
`;

function Logo({ reduce }: { reduce: boolean }) {
  return (
    <svg viewBox="0 0 160 112" className="w-[min(46vw,220px)] overflow-visible" fill="none" aria-hidden focusable="false">
      {PATHS.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="currentColor"
          stroke="currentColor"
          strokeWidth={1.4}
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0, fillOpacity: 0, strokeOpacity: 1 }}
          animate={{ pathLength: 1, fillOpacity: 1, strokeOpacity: 0 }}
          transition={{
            pathLength: { duration: DRAW, delay: i * STAGGER, ease: EASE },
            fillOpacity: { duration: FILL, delay: FILL_AT, ease: EASE },
            strokeOpacity: { duration: FILL, delay: FILL_AT, ease: EASE },
          }}
        />
      ))}
    </svg>
  );
}

// Satu sisi tirai. Logo yang sama digambar di kedua sisi dan dipotong di garis tengah,
// jadi saat tirai terbelah, logonya ikut terbelah.
function Half({ side, open, reduce, onDone }: { side: "top" | "bottom"; open: boolean; reduce: boolean; onDone?: () => void }) {
  const top = side === "top";
  return (
    <motion.div
      aria-hidden={!top}
      className={`absolute inset-x-0 ${top ? "top-0" : "bottom-0"} h-[calc(50dvh+1px)] overflow-hidden bg-[var(--pl-bg)] text-[var(--pl-fg)] will-change-transform`}
      initial={false}
      animate={{ y: open && !reduce ? (top ? "-100%" : "100%") : "0%" }}
      transition={{ duration: EXIT, ease: EASE }}
      onAnimationComplete={open ? onDone : undefined}
    >
      <div className={`absolute inset-x-0 ${top ? "top-0" : "bottom-0"} grid h-dvh place-items-center`}>
        <Logo reduce={reduce} />
      </div>
    </motion.div>
  );
}

export default function Preloader() {
  const reduce = !!useReducedMotion();
  const [phase, setPhase] = useState<"play" | "exit" | "gone">("play");

  useEffect(() => {
    let seen = false;
    if (SKIP_IF_SEEN) {
      try { seen = !!sessionStorage.getItem(SESSION_KEY); } catch {}
    }
    if (seen) {
      // Pengunjung yang kembali: skrip kecil di <head> sudah menyembunyikan overlay sebelum tampil.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhase("gone");
      return;
    }
    // Kunci scroll selama animasi, lalu lepaskan begitu tirai mulai terbuka.
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const t = setTimeout(() => { root.style.overflow = prev; setPhase("exit"); }, (reduce ? 0.7 : EXIT_AT) * 1000);
    return () => { clearTimeout(t); root.style.overflow = prev; };
  }, [reduce]);

  // Tandai sesi ini sudah melihat preloader hanya setelah animasinya benar-benar selesai.
  useEffect(() => {
    if (phase !== "gone" || !SKIP_IF_SEEN) return;
    try { sessionStorage.setItem(SESSION_KEY, "1"); } catch {}
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <div
      className={`pl-root fixed inset-0 z-[9999] ${phase === "exit" ? "pointer-events-none" : ""}`}
      role="status"
      aria-label="Loading"
    >
      <style>{CSS}</style>
      {reduce ? (
        // Untuk pengunjung "reduced motion": tanpa gambar stroke dan tanpa geser, hanya memudar.
        <motion.div
          className="absolute inset-0 grid place-items-center bg-[var(--pl-bg)] text-[var(--pl-fg)]"
          initial={false}
          animate={{ opacity: phase === "exit" ? 0 : 1 }}
          transition={{ duration: 0.35 }}
          onAnimationComplete={() => phase === "exit" && setPhase("gone")}
        >
          <Logo reduce />
        </motion.div>
      ) : (
        <>
          <Half side="top" open={phase === "exit"} reduce={false} onDone={() => setPhase("gone")} />
          <Half side="bottom" open={phase === "exit"} reduce={false} />
        </>
      )}
    </div>
  );
}