"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Images, Pause, Play, X } from "lucide-react";
import { PROJECTS } from "@/config";
import { fill, useI18n } from "@/i18n";
import { SocialIcon } from "./Icons";
import { FOTO_PROYEK } from "@/foto";

// Teks pop-up dan slideshow foto ada di file ini supaya src/i18n.tsx tidak perlu diubah.
const PT = {
  id: { prev: "Foto sebelumnya", next: "Foto berikutnya", open: "Perbesar", of: "Foto {i} dari {n}", count: "{n} foto", close: "Tutup", pause: "Jeda slideshow", play: "Putar slideshow" },
  en: { prev: "Previous photo", next: "Next photo", open: "Enlarge", of: "Photo {i} of {n}", count: "{n} photos", close: "Close", pause: "Pause slideshow", play: "Play slideshow" },
  de: { prev: "Vorheriges Foto", next: "Nächstes Foto", open: "Vergrößern", of: "Foto {i} von {n}", count: "{n} Fotos", close: "Schließen", pause: "Slideshow anhalten", play: "Slideshow abspielen" },
} as const;

// Foto bergeser otomatis tiap beberapa detik (satuan milidetik). Ubah angkanya untuk mempercepat atau memperlambat.
const AUTOPLAY_MS = 4000;

const ARROW = "absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur transition hover:bg-black/70 focus-visible:opacity-100";

// ===== Gambar sampul pengganti (ilustrasi) untuk proyek yang belum punya foto =====
type CoverKind = "Web" | "IoT" | "Database";

const CSS = `
.pc-bar{transform-box:fill-box;transform-origin:bottom;animation:pc-grow .9s cubic-bezier(.2,.8,.2,1) both}
.pc-dot{animation:pc-blink 1.6s ease-in-out infinite}
.pc-wave{animation:pc-wave 2.4s ease-in-out infinite}
.pc-dash{stroke-dasharray:5 6;animation:pc-flow 1.4s linear infinite}
@keyframes pc-grow{from{transform:scaleY(0)}}
@keyframes pc-blink{50%{opacity:.25}}
@keyframes pc-wave{0%,100%{opacity:.25}50%{opacity:1}}
@keyframes pc-flow{to{stroke-dashoffset:-22}}
@media (prefers-reduced-motion:reduce){.pc-bar,.pc-dot,.pc-wave,.pc-dash{animation:none}}
`;

const short = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

function Chrome({ title }: { title: string }) {
  return (
    <g>
      <rect x="90" y="34" width="420" height="232" rx="14" className="fill-card stroke-line" strokeWidth="1.5" />
      <circle cx="110" cy="52" r="4" fill="#f87171" />
      <circle cx="124" cy="52" r="4" fill="#fbbf24" />
      <circle cx="138" cy="52" r="4" fill="#34d399" />
      <rect x="166" y="44" width="230" height="17" rx="8.5" className="fill-line" fillOpacity=".7" />
      <text x="178" y="56" fontSize="9.5" className="fill-muted" fontFamily="ui-monospace,monospace">{short(title, 34)}</text>
      <line x1="90" y1="70" x2="510" y2="70" className="stroke-line" />
    </g>
  );
}

function Web({ title }: { title: string }) {
  const bars = [34, 52, 40, 66, 48, 78, 58];
  return (
    <>
      <Chrome title={title} />
      <path d="M90 70 H174 V252 a14 14 0 0 1 -14 14 H104 a14 14 0 0 1 -14 -14 Z" className="fill-accent/10" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="102" y={84 + i * 24} width={i === 0 ? 60 : 50 + ((i * 7) % 12)} height="10" rx="5" className={i === 0 ? "fill-accent" : "fill-accent/30"} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={188 + i * 108} y="82" width="98" height="46" rx="9" className="fill-bg stroke-line" />
          <rect x={198 + i * 108} y="92" width="34" height="5" rx="2.5" className="fill-line" />
          <rect x={198 + i * 108} y="106" width="54" height="11" rx="4" className={i === 1 ? "fill-accent" : "fill-accent/60"} />
        </g>
      ))}
      <rect x="188" y="140" width="190" height="112" rx="9" className="fill-bg stroke-line" />
      <rect x="200" y="150" width="50" height="5" rx="2.5" className="fill-line" />
      {bars.map((h, i) => (
        <rect key={i} className="pc-bar fill-accent/70" style={{ animationDelay: `${i * 90}ms` }} x={202 + i * 24} y={238 - h} width="14" height={h} rx="4" />
      ))}
      <path d="M209 214 L233 196 L257 204 L281 176 L305 188 L329 164 L353 172" fill="none" className="stroke-accent" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="390" y="140" width="108" height="112" rx="9" className="fill-bg stroke-line" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle cx="404" cy={160 + i * 20} r="5" className="fill-accent/40" />
          <rect x="416" y={156 + i * 20} width={56 - (i % 3) * 8} height="5" rx="2.5" className="fill-line" />
          <rect x="416" y={165 + i * 20} width="30" height="4" rx="2" className="fill-line" fillOpacity=".55" />
        </g>
      ))}
    </>
  );
}

function Iot({ title }: { title: string }) {
  return (
    <>
      {/* papan ESP32 */}
      <g>
        <path className="pc-wave stroke-accent" d="M96 62 q30 -22 60 0" fill="none" strokeWidth="3" strokeLinecap="round" />
        <path className="pc-wave stroke-accent" style={{ animationDelay: ".3s" }} d="M108 74 q18 -13 36 0" fill="none" strokeWidth="3" strokeLinecap="round" />
        <circle className="pc-wave fill-accent" style={{ animationDelay: ".6s" }} cx="126" cy="86" r="4" />
        <rect x="64" y="104" width="124" height="112" rx="11" className="fill-card stroke-accent" strokeWidth="2" />
        <rect x="86" y="124" width="52" height="52" rx="6" className="fill-accent/20 stroke-accent" />
        <text x="112" y="155" fontSize="10" textAnchor="middle" className="fill-accent" fontFamily="ui-monospace,monospace" fontWeight="700">ESP32</text>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect x={74 + i * 20} y="98" width="8" height="8" rx="2" className="fill-muted" fillOpacity=".7" />
            <rect x={74 + i * 20} y="214" width="8" height="8" rx="2" className="fill-muted" fillOpacity=".7" />
          </g>
        ))}
        <circle className="pc-dot" cx="164" cy="132" r="4" fill="#34d399" />
        <rect x="152" y="150" width="24" height="10" rx="3" className="fill-line" />
      </g>
      <path className="pc-dash stroke-accent" d="M190 160 C 220 160, 220 150, 252 150" fill="none" strokeWidth="2" strokeLinecap="round" />
      {/* dasbor */}
      <rect x="252" y="40" width="298" height="220" rx="14" className="fill-card stroke-line" strokeWidth="1.5" />
      <circle cx="270" cy="58" r="4" fill="#f87171" />
      <circle cx="284" cy="58" r="4" fill="#fbbf24" />
      <circle cx="298" cy="58" r="4" fill="#34d399" />
      <rect x="322" y="50" width="200" height="17" rx="8.5" className="fill-line" fillOpacity=".7" />
      <text x="334" y="62" fontSize="9.5" className="fill-muted" fontFamily="ui-monospace,monospace">{short(title, 30)}</text>
      <line x1="252" y1="76" x2="550" y2="76" className="stroke-line" />
      <g>
        <rect x="266" y="88" width="126" height="84" rx="10" className="fill-bg stroke-line" />
        <path d="M290 150 A 30 30 0 0 1 368 150" fill="none" className="stroke-line" strokeWidth="9" strokeLinecap="round" />
        <path d="M290 150 A 30 30 0 0 1 340 124" fill="none" className="stroke-accent" strokeWidth="9" strokeLinecap="round" />
        <text x="329" y="152" fontSize="15" textAnchor="middle" className="fill-fg" fontWeight="700">27.4°C</text>
        <rect x="408" y="88" width="128" height="38" rx="10" className="fill-bg stroke-line" />
        <text x="422" y="112" fontSize="13" className="fill-fg" fontWeight="700">68%</text>
        <rect x="462" y="104" width="60" height="6" rx="3" className="fill-accent/30" />
        <rect x="462" y="104" width="40" height="6" rx="3" className="fill-accent" />
        <rect x="408" y="134" width="128" height="38" rx="10" className="fill-bg stroke-line" />
        <circle className="pc-dot" cx="424" cy="153" r="6" fill="#34d399" />
        <text x="438" y="157" fontSize="11" className="fill-fg" fontFamily="ui-monospace,monospace" fontWeight="700">PIR: 1</text>
      </g>
      <rect x="266" y="184" width="270" height="62" rx="10" className="fill-bg stroke-line" />
      <path d="M278 232 L308 214 L338 222 L368 198 L398 210 L428 194 L458 206 L488 196 L522 208" fill="none" className="stroke-accent" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

type TableProps = { x: number; y: number; w: number; rows: number; name: string };
function Table({ x, y, w, rows, name }: TableProps) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={26 + rows * 20 + 6} rx="9" className="fill-card stroke-line" strokeWidth="1.5" />
      <path d={`M${x} ${y + 26} V${y + 9} a9 9 0 0 1 9 -9 H${x + w - 9} a9 9 0 0 1 9 9 V${y + 26} Z`} className="fill-accent" />
      <text x={x + 12} y={y + 17} fontSize="10.5" fontWeight="700" className="fill-on" fontFamily="ui-monospace,monospace">{name}</text>
      {Array.from({ length: rows }).map((_, i) => (
        <g key={i}>
          <circle cx={x + 14} cy={y + 41 + i * 20} r="4" className={i === 0 ? "fill-accent" : "fill-line"} />
          <rect x={x + 26} y={y + 37 + i * 20} width={w - 52 - ((i * 9) % 22)} height="7" rx="3.5" className="fill-line" fillOpacity=".85" />
        </g>
      ))}
    </g>
  );
}

function Db({ title }: { title: string }) {
  return (
    <>
      <text x="300" y="24" fontSize="10" textAnchor="middle" className="fill-muted" fontFamily="ui-monospace,monospace">{short(title, 40)}</text>
      <path className="pc-dash stroke-accent" d="M222 100 C 262 100, 262 78, 306 78" fill="none" strokeWidth="2" strokeLinecap="round" />
      <path className="pc-dash stroke-accent" d="M150 150 C 150 190, 190 196, 232 196" fill="none" strokeWidth="2" strokeLinecap="round" />
      <path className="pc-dash stroke-accent" d="M394 116 C 394 160, 380 196, 360 196" fill="none" strokeWidth="2" strokeLinecap="round" />
      <Table x={66} y={52} w={156} rows={4} name="manuskrip" />
      <Table x={306} y={40} w={170} rows={3} name="karakter" />
      <Table x={232} y={168} w={140} rows={3} name="frekuensi" />
      <g className="pc-wave">
        <rect x="486" y="188" width="62" height="40" rx="8" className="fill-bg stroke-accent" />
        <text x="517" y="205" fontSize="9" textAnchor="middle" className="fill-accent" fontFamily="ui-monospace,monospace" fontWeight="700">CURSOR</text>
        <path d="M500 216 h34 M500 221 h22" className="stroke-accent" strokeWidth="2" strokeLinecap="round" />
      </g>
    </>
  );
}

function ProjectCover({ kind, title }: { kind: CoverKind; title: string }) {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(var(--line)_1px,transparent_1px)] bg-[size:16px_16px]">
      <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-accent/15 via-transparent to-violet-500/15" />
      <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={title} className="absolute inset-0 h-full w-full">
        <style>{CSS}</style>
        {kind === "IoT" ? <Iot title={title} /> : kind === "Database" ? <Db title={title} /> : <Web title={title} />}
      </svg>
    </div>
  );
}

// Bagian atas kartu: foto proyek (bisa digeser dan diklik untuk memperbesar) atau gambar pengganti kalau belum ada foto.
function Media({ photos, title, kind, tall, paused, onOpen }: { photos: string[]; title: string; kind: CoverKind; tall: boolean; paused: boolean; onOpen: (i: number) => void }) {
  const pt = PT[useI18n().lang];
  const [i, setI] = useState(0);
  const [down, setDown] = useState<number | null>(null);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [visible, setVisible] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const n = photos.length;

  // Geser otomatis berhenti sementara saat kursor di atas foto, ada fokus keyboard, foto disentuh/digeser,
  // pop-up terbuka, kartu tidak terlihat di layar, tab tidak aktif, atau pengunjung menekan tombol jeda.
  const playing = n > 1 && !reduce && visible && !tabHidden && !hover && !focus && down === null && !paused && !userPaused;

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(m.matches);
    sync();
    m.addEventListener("change", sync);
    const vis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => { m.removeEventListener("change", sync); document.removeEventListener("visibilitychange", vis); };
  }, []);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [n]);
  // Pindah ke foto berikutnya; setelah foto terakhir kembali ke foto pertama.
  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setI((v) => (v + 1) % n), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [playing, i, n]);

  if (!n) {
    return (
      <div className={`relative ${tall ? "h-56 md:h-80" : "h-56"} overflow-hidden border-b border-line`}>
        <ProjectCover kind={kind} title={title} />
      </div>
    );
  }
  const go = (d: number) => setI((v) => (v + d + n) % n);
  // Geser ke kiri/kanan di layar sentuh atau dengan mouse untuk berpindah foto.
  const up = (e: PointerEvent) => {
    if (down !== null && n > 1 && Math.abs(e.clientX - down) > 45) go(e.clientX < down ? 1 : -1);
    setDown(null);
  };
  return (
    <div className={`group relative ${tall ? "h-56 md:h-80" : "h-56"} select-none overflow-hidden border-b border-line bg-bg/40`} onPointerDown={(e) => setDown(e.clientX)} onPointerUp={up} onPointerCancel={() => setDown(null)} ref={root} onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)} onPointerLeave={() => setHover(false)} onFocus={(e) => (e.target as HTMLElement).matches(":focus-visible") && setFocus(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocus(false); }}>
      <style>{"@keyframes pj-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}@media (prefers-reduced-motion:reduce){.pj-bar{animation:none!important}}"}</style>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.button
          key={i}
          type="button"
          onClick={() => onOpen(i)}
          aria-label={fill(pt.of, { i: i + 1, n })}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="absolute inset-0 cursor-zoom-in"
        >
          <Image src={photos[i]} alt={`${title} (${i + 1}/${n})`} fill unoptimized sizes="(min-width: 768px) 50vw, 100vw" draggable={false} className="object-cover transition duration-500 group-hover:scale-[1.03]" />
        </motion.button>
      </AnimatePresence>
      <span className="pointer-events-none absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-2.5 py-1 text-xs font-medium text-white opacity-0 backdrop-blur transition group-hover:opacity-100 max-md:opacity-100">
        <Expand size={12} aria-hidden /> {n > 1 ? `${i + 1}/${n}` : pt.open}
      </span>
      {n > 1 && (
        <>
          <button type="button" onClick={() => setUserPaused((v) => !v)} aria-label={userPaused ? pt.play : pt.pause} aria-pressed={userPaused} className="absolute left-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-black/45 text-white opacity-0 backdrop-blur transition hover:bg-black/70 focus-visible:opacity-100 group-hover:opacity-100 max-md:opacity-100">
            {userPaused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
          </button>
          {playing && <span key={i} aria-hidden className="pj-bar absolute inset-x-0 bottom-0 z-10 h-[3px] origin-left bg-accent" style={{ animation: `pj-fill ${AUTOPLAY_MS}ms linear forwards` }} />}
          <button type="button" onClick={() => go(-1)} aria-label={pt.prev} className={`${ARROW} left-3 opacity-0 group-hover:opacity-100 max-md:opacity-100`}><ChevronLeft size={18} aria-hidden /></button>
          <button type="button" onClick={() => go(1)} aria-label={pt.next} className={`${ARROW} right-3 opacity-0 group-hover:opacity-100 max-md:opacity-100`}><ChevronRight size={18} aria-hidden /></button>
          <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1.5">
            {photos.map((_, d) => (
              <button key={d} type="button" onClick={() => setI(d)} aria-label={fill(pt.of, { i: d + 1, n })} aria-current={d === i} className={`h-1.5 rounded-full transition-all ${d === i ? "w-5 bg-white" : "w-1.5 bg-white/55 hover:bg-white/80"}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// Tampilan layar penuh: foto besar, panah, keyboard (← → Esc), dan deretan thumbnail.
function Lightbox({ photos, title, index, setIndex, onClose }: { photos: string[]; title: string; index: number; setIndex: (i: number) => void; onClose: () => void }) {
  const pt = PT[useI18n().lang];
  const n = photos.length;
  const go = (d: number) => setIndex((index + d + n) % n);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft" && n > 1) setIndex((index - 1 + n) % n);
      else if (e.key === "ArrowRight" && n > 1) setIndex((index + 1) % n);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = prev; };
  }, [index, n, onClose, setIndex]);

  return (
    <motion.div role="dialog" aria-modal="true" aria-label={title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-[120] flex flex-col bg-black/85 p-4 backdrop-blur-md" onClick={onClose}>
      <div className="flex items-center justify-between gap-4 text-white" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{title}</p>
          <p className="font-mono text-xs text-white/60">{fill(pt.of, { i: index + 1, n })}</p>
        </div>
        <button type="button" autoFocus onClick={onClose} aria-label={pt.close} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 transition hover:bg-white/20"><X size={18} aria-hidden /></button>
      </div>
      <div className="relative my-3 min-h-0 flex-1" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div key={index} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="absolute inset-0">
            <Image src={photos[index]} alt={`${title} (${index + 1}/${n})`} fill unoptimized sizes="100vw" className="object-contain" />
          </motion.div>
        </AnimatePresence>
        {n > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label={pt.prev} className={`${ARROW} left-1 h-11 w-11`}><ChevronLeft size={20} aria-hidden /></button>
            <button type="button" onClick={() => go(1)} aria-label={pt.next} className={`${ARROW} right-1 h-11 w-11`}><ChevronRight size={20} aria-hidden /></button>
          </>
        )}
      </div>
      {n > 1 && (
        <div className="flex justify-center gap-2 overflow-x-auto pb-1" onClick={(e) => e.stopPropagation()}>
          {photos.map((src, d) => (
            <button key={src} type="button" onClick={() => setIndex(d)} aria-label={fill(pt.of, { i: d + 1, n })} aria-current={d === index} className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${d === index ? "border-accent opacity-100" : "border-transparent opacity-55 hover:opacity-90"}`}>
              <Image src={src} alt="" fill unoptimized sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </motion.div>
  );
}

// Daftar foto tiap proyek diisi di src/foto.ts (satu alamat, atau beberapa alamat dalam [ ]).
const PHOTOS: string[][] = PROJECTS.map((_, i) => {
  const v = (FOTO_PROYEK as readonly (string | readonly string[])[])[i];
  return (Array.isArray(v) ? [...v] : v ? [v as string] : []).filter(Boolean);
});

export default function Projects() {
  const photos = PHOTOS;
  const { t, lang } = useI18n();
  const pt = PT[lang];
  const [filter, setFilter] = useState("Semua");
  const [box, setBox] = useState<{ p: number; i: number } | null>(null);
  const list = PROJECTS.filter((p) => filter === "Semua" || p.cats.includes(filter));
  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        {["Semua", "Web", "Database", "IoT"].map((f) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={filter === f ? "btn" : "box px-4 py-2 text-sm"}>{f === "Semua" ? t.common.all : f}</button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {list.map((p, i) => {
          const idx = PROJECTS.indexOf(p);
          const pics = photos[idx] ?? [];
          return (
            <motion.article layout key={p.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`box flex flex-col overflow-hidden ${i === 0 ? "md:col-span-2" : ""}`}>
              <Media photos={pics} title={p.title} kind={(["IoT", "Database"].includes(p.cats[0]) ? p.cats[0] : "Web") as CoverKind} tall={i === 0} paused={box !== null} onOpen={(k) => setBox({ p: idx, i: k })} />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold">{p.title}</h3>
                  {pics.length > 1 && (
                    <span className="mt-1 inline-flex shrink-0 items-center gap-1 font-mono text-xs text-muted"><Images size={13} aria-hidden />{fill(pt.count, { n: pics.length })}</span>
                  )}
                </div>
                <p className="mt-2 text-sm text-muted">{t.projects.descs[idx] ?? p.desc}</p>
                <div className="my-4 flex flex-wrap gap-2">{p.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}</div>
                <div className="mt-auto flex gap-2">
                  <a href={p.github} className="box flex items-center gap-2 px-4 py-2 text-sm"><SocialIcon name="github" size={15} />{t.projects.github}</a>
                  <a href={p.demo} className="btn">{t.projects.liveDemo}<ArrowUpRight size={15} /></a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
      {/* Dipasang langsung di <body> supaya selalu berada di atas navbar dan pemutar musik. */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {box && photos[box.p]?.length ? (
              <Lightbox photos={photos[box.p]} title={PROJECTS[box.p].title} index={box.i} setIndex={(k) => setBox({ p: box.p, i: k })} onClose={() => setBox(null)} />
            ) : null}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}