"use client";

import { useI18n } from "@/i18n";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { PROFILE } from "@/config";

// Waktu tampil minimum (ms) supaya animasi tidak berkedip. Loader menutup setelah halaman, font,
// dan waktu minimum ini selesai.
const MIN_MS = 2200;
// Batas aman: kalau ada aset yang macet, loader tetap menutup.
const MAX_MS = 7000;
const R = 54;
const C = 2 * Math.PI * R;
const EASE = [0.76, 0, 0.24, 1] as const;

// Jumlah tahap status; teksnya ada di i18n.tsx (t.loader.status).
const STEPS = 5;

export default function Loader() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"loading" | "exiting" | "gone">("loading");
  const [step, setStep] = useState(0);
  // Tahun ditulis di browser (bukan saat prerender) supaya build Cache Components tidak error.
  const yearEl = useRef<HTMLSpanElement>(null);
  const p = useMotionValue(0);
  const offset = useTransform(p, (v) => C * (1 - v / 100));
  const count = useTransform(p, (v) => String(Math.min(100, Math.round(v))).padStart(3, "0"));
  const barScale = useTransform(p, (v) => v / 100);
  const raf = useRef(0);

  useEffect(() => { if (yearEl.current) yearEl.current.textContent = String(new Date().getFullYear()); }, []);

  // Kunci scroll selama loader tampil.
  useEffect(() => {
    if (phase === "gone") return;
    const el = document.documentElement;
    const prev = el.style.overflow;
    el.style.overflow = "hidden";
    return () => { el.style.overflow = prev; };
  }, [phase]);

  useEffect(() => {
    const min = reduce ? 600 : MIN_MS;
    const start = performance.now();
    let last = start;
    let ready = false;
    const markReady = () => { ready = true; };

    const fonts = (document.fonts?.ready ?? Promise.resolve()).catch(() => {});
    fonts.then(() => {
      if (document.readyState === "complete") markReady();
      else window.addEventListener("load", markReady, { once: true });
    });

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const elapsed = now - start;
      const done = (ready && elapsed >= min) || elapsed >= MAX_MS;
      // Menuju 88% selagi menunggu, 96% kalau aset siap tapi waktu minimum belum habis, lalu 100%.
      const target = done ? 100 : ready ? 96 : 88;
      const cur = p.get();
      const next = Math.min(100, cur + (target - cur) * (1 - Math.exp(-dt * 2.6)) + (done ? dt * 40 : dt * 3));
      p.set(Math.min(next, target === 100 ? 100 : target));
      setStep(Math.min(STEPS - 1, Math.floor((p.get() / 100) * STEPS)));
      if (p.get() >= 99.6) {
        p.set(100);
        setStep(STEPS - 1);
        setTimeout(() => setPhase("exiting"), 350);
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf.current); window.removeEventListener("load", markReady); };
  }, [p, reduce]);

  if (phase === "gone") return null;
  const exiting = phase === "exiting";
  const half = "absolute inset-x-0 bg-bg";
  const slide = { duration: reduce ? 0.3 : 0.95, ease: EASE, delay: reduce ? 0 : 0.35 };

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden" role="status" aria-live="polite" aria-busy={!exiting} aria-label={t.loader.aria}>
      <noscript><style>{".loader-root{display:none}"}</style></noscript>
      <div className="loader-root absolute inset-0">
        {/* Dua tirai yang membuka ke atas dan bawah saat selesai */}
        <motion.div className={`${half} top-0 h-1/2`} animate={{ y: exiting ? "-101%" : 0 }} transition={slide} onAnimationComplete={() => { if (exiting) setPhase("gone"); }} />
        <motion.div className={`${half} bottom-0 h-1/2`} animate={{ y: exiting ? "101%" : 0 }} transition={slide} />

        <motion.div
          className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10"
          animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 1.06 : 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          {/* Latar: cahaya aksen dan garis kisi tipis */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 opacity-60 [background:radial-gradient(circle_at_50%_45%,color-mix(in_srgb,var(--accent)_16%,transparent),transparent_55%)]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(var(--fg)_1px,transparent_1px),linear-gradient(90deg,var(--fg)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(circle_at_50%_45%,#000,transparent_70%)]" />

          <div className="relative flex items-start justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-muted sm:text-xs">
            <span>{t.loader.portfolio}</span>
            <span ref={yearEl} suppressHydrationWarning />
          </div>

          <div className="relative flex flex-col items-center">
            <div className="relative grid h-40 w-40 place-items-center sm:h-48 sm:w-48">
              <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" aria-hidden>
                {/* Cincin tipis yang berputar pelan */}
                <motion.g animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 18, ease: "linear", repeat: Infinity }} style={{ originX: "60px", originY: "60px" }}>
                  <circle cx="60" cy="60" r="58" fill="none" stroke="var(--line)" strokeWidth="0.6" strokeDasharray="2 5" />
                </motion.g>
                <circle cx="60" cy="60" r={R} fill="none" stroke="var(--line)" strokeWidth="1.5" />
                <g transform="rotate(-90 60 60)">
                  <motion.circle cx="60" cy="60" r={R} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={C} style={{ strokeDashoffset: offset, filter: "drop-shadow(0 0 6px var(--accent))" }} />
                </g>
              </svg>
              <div className="flex font-mono text-4xl font-bold tracking-tight sm:text-5xl" aria-hidden>
                {PROFILE.initials.split("").map((ch, i) => (
                  <motion.span key={i} initial={{ opacity: 0, y: 14, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: 0.15 + i * 0.12, duration: 0.6, ease: "easeOut" }}>{ch}</motion.span>
                ))}
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: reduce ? 1 : [0, 1, 1, 0] }} transition={{ delay: 0.5, duration: 1, repeat: reduce ? 0 : Infinity, times: [0, 0.1, 0.6, 0.7] }} className="text-accent">_</motion.span>
              </div>
            </div>

            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }} className="mt-8 text-center text-lg font-semibold tracking-wide sm:text-xl">
              {PROFILE.name}
            </motion.p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.6 }} className="mt-2 text-center font-mono text-xs text-accent sm:text-sm">
              {t.nametag.subtitle}
            </motion.p>
          </div>

          <div className="relative">
            <div className="flex items-end justify-between gap-4">
              <p className="font-mono text-xs text-muted sm:text-sm">
                <span className="text-accent">●</span> {t.loader.status[step]}<span className="inline-block w-6 text-left">{exiting ? "" : "..."}</span>
              </p>
              <motion.span className="font-mono text-5xl font-bold leading-none tabular-nums sm:text-7xl" aria-hidden>{count}</motion.span>
            </div>
            <div className="mt-4 h-px w-full bg-line">
              <motion.div className="h-px origin-left bg-accent shadow-[0_0_8px_var(--accent)]" style={{ scaleX: barScale }} />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
