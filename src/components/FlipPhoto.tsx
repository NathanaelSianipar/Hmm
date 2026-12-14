"use client";

import { KeyboardEvent, PointerEvent, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ABOUT_PHOTOS, PROFILE } from "@/config";

const MAX_TILT = 30; // derajat kemiringan maksimum saat kursor di tepi foto
const DEAD_ZONE = 0.25; // bagian tengah foto yang tidak memicu efek

const IMG = "absolute inset-0 h-full w-full object-cover";

export default function FlipPhoto() {
  const reduce = useReducedMotion();
  const [side, setSide] = useState(0); // 0 = foto A, 1 = foto B
  const [flipping, setFlipping] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  const rx = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 });
  const ry = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 });

  const reset = () => { rx.set(0); ry.set(0); };

  // Kursor mendekati sebuah tepi: foto terangkat dari tepi itu dan memperlihatkan foto lawannya.
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (flipping || reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    const amt = (n: number) => Math.sign(n) * Math.max(0, (Math.abs(n) - DEAD_ZONE) / (1 - DEAD_ZONE));
    const ax = amt(nx);
    const ay = amt(ny);
    // Poros ada di sisi berlawanan dengan kursor, sehingga sisi dekat kursor yang terangkat.
    const next = `${nx > 0 ? "0%" : "100%"} ${ny > 0 ? "0%" : "100%"}`;
    if (next !== origin) setOrigin(next);
    ry.set(ax * MAX_TILT);
    rx.set(-ay * MAX_TILT);
  };

  const flip = () => {
    if (flipping) return;
    reset();
    setOrigin("50% 50%");
    setFlipping(true);
    setSide((s) => 1 - s);
  };

  const key = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
  };

  const [a, b] = ABOUT_PHOTOS;
  const under = side === 0 ? b : a; // foto yang mengintip dari balik foto aktif

  return (
    <div className="mx-auto w-full max-w-[280px]">
      <div className="relative">
        <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-accent" />
        <div
          role="button"
          tabIndex={0}
          aria-label={`Foto ${PROFILE.name}. Tekan untuk memutar ke foto ${side === 0 ? "kedua" : "pertama"}.`}
          onPointerMove={move}
          onPointerLeave={reset}
          onClick={flip}
          onKeyDown={key}
          className="group relative aspect-[4/5] w-full cursor-pointer select-none rounded-2xl outline-none [perspective:900px] focus-visible:ring-2 focus-visible:ring-accent"
        >
          {/* Foto lawan di bawah, hanya terlihat saat foto aktif terangkat. */}
          <div className={`absolute inset-0 overflow-hidden rounded-2xl shadow-[inset_0_0_40px_rgba(0,0,0,0.5)] transition-opacity duration-200 ${flipping ? "opacity-0" : "opacity-100"}`}>
            <Image src={under} alt="" width={800} height={1000} unoptimized draggable={false} className={IMG} />
            <div className="absolute inset-0 bg-black/25" />
          </div>

          {/* Lapisan miring mengikuti kursor. */}
          <motion.div
            style={{ rotateX: rx, rotateY: ry, transformOrigin: origin, transformStyle: "preserve-3d" }}
            className="absolute inset-0"
          >
            {/* Lapisan putar saat diklik. */}
            <motion.div
              initial={false}
              animate={{ rotateY: side * 180 }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 70, damping: 15 }}
              onAnimationComplete={() => setFlipping(false)}
              style={{ transformStyle: "preserve-3d" }}
              className="absolute inset-0"
            >
              <div className="absolute inset-0 overflow-hidden rounded-2xl shadow-xl [backface-visibility:hidden]">
                <Image src={a} alt={`Foto ${PROFILE.name}`} width={800} height={1000} unoptimized draggable={false} className={IMG} />
              </div>
              <div className="absolute inset-0 overflow-hidden rounded-2xl shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <Image src={b} alt={`Foto ${PROFILE.name} (kedua)`} width={800} height={1000} unoptimized draggable={false} className={IMG} />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      <p className="mt-6 text-center font-mono text-xs text-muted">Arahkan kursor • Klik untuk memutar</p>
    </div>
  );
}
