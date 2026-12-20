"use client";

import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ABOUT_PHOTO, PROFILE } from "@/config";
import { fill, useI18n } from "@/i18n";

const SPRING = { stiffness: 170, damping: 16, mass: 0.6 };

// Foto 3D: kartu miring mengikuti kursor/jari, dengan lapisan berlapis (bayangan, bingkai, foto, label)
// yang berada di kedalaman berbeda sehingga terlihat melayang dan berparalaks.
export default function AboutPhoto() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  // Posisi pointer relatif terhadap kartu: -0.5 (kiri/atas) sampai 0.5 (kanan/bawah).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-16, 16]), SPRING);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [16, -16]), SPRING);
  // Foto bergeser sedikit berlawanan arah supaya terasa ada kedalaman di dalam bingkai.
  const imgX = useSpring(useTransform(px, [-0.5, 0.5], [10, -10]), SPRING);
  const imgY = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), SPRING);
  const glareX = useTransform(px, [-0.5, 0.5], [0, 100]);
  const glareY = useTransform(py, [-0.5, 0.5], [0, 100]);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.38), transparent 55%)`;

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { px.set(0); py.set(0); };

  return (
    <div className="mx-auto w-full max-w-[280px] [perspective:900px]">
      <motion.div
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          onPointerMove={move}
          onPointerDown={move}
          onPointerLeave={reset}
          onPointerCancel={reset}
          onPointerUp={(e) => { if (e.pointerType === "touch") reset(); }}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative aspect-[4/5] w-full touch-pan-y select-none"
        >
          {/* Cahaya di belakang kartu */}
          <div aria-hidden className="absolute inset-3 rounded-2xl bg-accent/40 blur-2xl" style={{ transform: "translateZ(-70px)" }} />
          {/* Bingkai garis yang bergeser di belakang foto */}
          <div aria-hidden className="absolute inset-0 rounded-2xl border-2 border-accent/50" style={{ transform: "translateZ(-30px) translate(12px, 12px)" }} />
          {/* Kartu foto */}
          <div className="absolute inset-0 overflow-hidden rounded-2xl border border-line bg-card shadow-2xl" style={{ transform: "translateZ(0)" }}>
            <motion.div className="absolute -inset-3" style={{ x: imgX, y: imgY }}>
              <Image src={ABOUT_PHOTO} alt={fill(t.nametag.photoAlt, { name: PROFILE.name })} width={800} height={1000} unoptimized draggable={false} className="h-full w-full object-cover" />
            </motion.div>
            <motion.div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: glare }} />
          </div>
          {/* Label yang menonjol ke depan */}
          <div
            aria-hidden
            className="box absolute -bottom-3 -left-3 px-3 py-1.5 font-mono text-xs shadow-xl backdrop-blur"
            style={{ transform: "translateZ(70px)" }}
          >
            <span className="text-accent">●</span> {PROFILE.name.split(" ")[0]}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
