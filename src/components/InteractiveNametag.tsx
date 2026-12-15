"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { PROFILE } from "@/config";
import { SocialRow } from "./Icons";

const FACE = "absolute inset-0 flex flex-col items-center rounded-2xl border border-line bg-card/90 group-focus-visible:border-accent p-6 shadow-2xl backdrop-blur-xl [backface-visibility:hidden]";

export default function InteractiveNametag() {
  const [flipped, setFlipped] = useState(false);
  const dragged = useRef(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const tilt = useSpring(useTransform(x, [-300, 300], [-14, 14]), { stiffness: 200, damping: 12 });
  // Ujung bawah tali mengikuti posisi dan kemiringan penjepit kartu.
  const rad = useTransform(tilt, (d) => (d * Math.PI) / 180);
  const endX = useTransform(() => 140 + x.get() + 191 * Math.sin(rad.get()));
  const endY = useTransform(() => 66 + y.get() + 191 * (1 - Math.cos(rad.get())));
  const flip = () => setFlipped((f) => !f);

  return (
    <div className="relative order-first flex origin-top flex-col items-center max-lg:-mb-36 max-lg:scale-[0.72] lg:order-none">
      <svg width="280" height="1" className="pointer-events-none absolute left-1/2 top-0 z-40 -translate-x-1/2 overflow-visible" aria-hidden>
        {/* Bilah lightsaber: lapisan cahaya luar, badan warna aksen, inti putih, dan denyut energi. */}
        <g className="saber" strokeLinecap="round">
          <g className="saber-glow">
            <motion.line x1={140} y1={-800} x2={endX} y2={endY} stroke="var(--accent)" strokeWidth={46} opacity={0.07} />
            <motion.line x1={140} y1={-800} x2={endX} y2={endY} stroke="var(--accent)" strokeWidth={34} opacity={0.12} />
            <motion.line x1={140} y1={-800} x2={endX} y2={endY} stroke="var(--accent)" strokeWidth={24} opacity={0.22} />
          </g>
          <motion.line x1={140} y1={-800} x2={endX} y2={endY} stroke="var(--accent)" strokeWidth={13} />
          <motion.line className="saber-pulse" x1={140} y1={-800} x2={endX} y2={endY} stroke="#fff" strokeWidth={10} strokeDasharray="26 94" opacity={0.55} />
          <motion.line x1={140} y1={-800} x2={endX} y2={endY} stroke="#eaf4ff" strokeWidth={5} />
        </g>
        {/* Titik cahaya di sambungan tali dan penjepit. */}
        <g className="saber-spark">
          <motion.circle cx={endX} cy={endY} r={28} fill="var(--accent)" fillOpacity={0.28} />
          <motion.circle cx={endX} cy={endY} r={13} fill="#fff" />
        </g>
      </svg>
      <motion.div
        drag
        dragSnapToOrigin
        dragElastic={0.2}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 16 }}
        whileDrag={{ cursor: "grabbing" }}
        style={{ x, y, rotate: tilt, outline: "none" }}
        onPointerDown={() => { dragged.current = false; }}
        onDragStart={() => { dragged.current = true; }}
        onClickCapture={(e) => {
          // klik setelah drag diabaikan, termasuk pada tautan
          if (dragged.current) { e.preventDefault(); e.stopPropagation(); }
        }}
        onClick={flip}
        onKeyDown={(e) => {
          dragged.current = false;
          if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); flip(); }
        }}
        role="button"
        tabIndex={0}
        aria-label="Kartu identitas. Tekan Enter untuk memutar."
        className="group relative z-50 cursor-grab touch-pan-y select-none rounded-2xl [perspective:1200px]"
      >
        <div className="h-16" />
        <div className="relative z-10 mx-auto -mt-1 h-5 w-14 rounded-md border border-line bg-card" />
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 110, damping: 16 }}
          className="relative h-[430px] w-[280px] [transform-style:preserve-3d]"
        >
          <div className={FACE} inert={flipped}>
            <Image src={PROFILE.photo} alt={`Foto ${PROFILE.name}`} width={144} height={144} unoptimized draggable={false} className="h-36 w-36 rounded-xl border border-line object-cover" />
            <h2 className="mt-4 text-center text-lg font-bold">{PROFILE.name}</h2>
            <p className="mt-1 text-sm text-muted">Full-Stack Web Developer</p>
            <p className="mt-3 rounded-full border border-accent px-3 py-1 font-mono text-xs text-accent">● Available for Projects</p>
            <div className="mt-auto flex w-full items-end justify-between">
              <div>
                <div className="h-8 w-32 bg-[repeating-linear-gradient(90deg,currentColor_0_2px,transparent_2px_5px,currentColor_5px_6px,transparent_6px_9px)]" />
                <p className="mt-1 font-mono text-xs text-muted">{PROFILE.id}</p>
              </div>
              <div className="grid grid-cols-7" aria-hidden>
                {Array.from({ length: 49 }, (_, i) => (
                  <span key={i} className={`h-1.5 w-1.5 ${(i * 7 + (i % 5)) % 3 ? "bg-current" : ""}`} />
                ))}
              </div>
            </div>
          </div>
          <div className={`${FACE} [transform:rotateY(180deg)]`} inert={!flipped}>
            <h2 className="text-lg font-bold">Tentang saya</h2>
            <p className="mt-3 text-center text-sm text-muted">Mahasiswa Teknologi Informasi yang senang mengubah masalah nyata menjadi sistem web, mobile, dan IoT yang rapi.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {["Laravel", "PostgreSQL", "Flutter", "ESP32", "Git"].map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
            <div className="mt-auto scale-90"><SocialRow expand={false} /></div>
          </div>
        </motion.div>
      </motion.div>
      <p className="mt-4 font-mono text-xs text-muted max-lg:mt-8">Tarik bebas • Klik untuk memutar</p>
    </div>
  );
}
