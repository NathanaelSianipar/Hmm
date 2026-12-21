"use client";

import { createElement, FormEvent, useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowRight, Briefcase, Clock, Code2, Database, Handshake, Laptop, MapPin, MessageCircle, Send, Smartphone } from "lucide-react";
import { SOCIAL_LINKS } from "@/config";
import { fill, useI18n } from "@/i18n";
import Buddy, { type Mood } from "./Buddy";

type Act = "walk" | "look" | "dance" | "stretch" | "vibe" | "daze";

const TOPIC_ICONS = [Handshake, Briefcase, Laptop, MessageCircle];
const FOCUS_ICONS = [Code2, Database, Smartphone];
const STACK = ["Laravel", "PostgreSQL", "Flutter", "ESP32", "Next.js", "PHP", "IoT", "Git", "Figma", "Python"];

const LABEL = "mb-2 block text-xs font-semibold uppercase tracking-wider text-muted";
const MAX = 600;

// Animasi dibuat dengan CSS murni dan otomatis berhenti untuk pengunjung yang mengaktifkan "reduced motion".
const CSS = `
@property --ang{syntax:"<angle>";inherits:false;initial-value:0deg}
.c-blob{animation:c-float 14s ease-in-out infinite}
.c-blob.b{animation-duration:19s;animation-direction:reverse}
@keyframes c-float{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(40px,-30px) scale(1.15)}}
.c-border{background:conic-gradient(from var(--ang),var(--accent),transparent 25%,#a78bfa 50%,transparent 75%,var(--accent));animation:c-spin 7s linear infinite}
@keyframes c-spin{to{--ang:360deg}}
.c-grad{background-size:200% auto;animation:c-shift 6s linear infinite}
@keyframes c-shift{to{background-position:200% center}}
.c-shine{position:relative;overflow:hidden}
.c-shine::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.35) 50%,transparent 65%);transform:translateX(-120%);animation:c-sheen 3.6s ease-in-out infinite}
@keyframes c-sheen{0%,55%{transform:translateX(-120%)}100%{transform:translateX(120%)}}
.c-marquee{overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.c-track{display:flex;width:max-content;animation:c-run 32s linear infinite}
@keyframes c-run{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.c-blob,.c-border,.c-grad,.c-shine::after,.c-track{animation:none}}
`;

export default function Contact() {
  const { t, lang } = useI18n();
  const c = t.contact;
  const [topic, setTopic] = useState(0);
  const [msg, setMsg] = useState("");
  const [time, setTime] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const charEl = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef<{ dx: number; dy: number; sx: number; sy: number; moved: boolean } | null>(null);
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  // Cermin state untuk dibaca di dalam timer tanpa menunggu render ulang.
  const freeRef = useRef(false); // true = sudah dikeluarkan dari kotak awal
  const readyRef = useRef(false);
  const insideRef = useRef(false); // kursor sedang di dalam kotak Connect With Me
  const focusedRef = useRef(false);
  const restRef = useRef(0);
  const actRef = useRef<Act | null>(null);
  const lastActive = useRef(0);
  const lockUntil = useRef(0);
  const restUntil = useRef(0);
  const greetCool = useRef(0);
  const cycle = useRef(0); // awal "siklus hidup" tokoh: aktif → duduk → mengantuk → tidur → bangun sendiri
  const sleepStart = useRef(0);
  const plan = useRef<"sweet" | "bad">("sweet");
  const dreamRef = useRef<"sweet" | "bad" | null>(null);

  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);
  const [free, setFree] = useState(false);
  const [homing, setHoming] = useState(false);
  const [walkMs, setWalkMs] = useState(0);
  const [focused, setFocused] = useState(false);
  const [waving, setWaving] = useState(false);
  const [jump, setJump] = useState<string | null>(null);
  const [lifted, setLifted] = useState(false);
  const [sad, setSad] = useState(false);
  const [wake, setWake] = useState(false);
  const [rest, setRest] = useState(0); // 0 aktif, 2 duduk, 3 mengantuk, 4 tidur
  const [act, setAct] = useState<Act | null>(null);
  const [dream, setDream] = useState<"sweet" | "bad" | null>(null);
  const [scared, setScared] = useState(false);
  const [note, setNote] = useState("");

  const sleepMood: Mood = dream === "sweet" ? "dream" : dream === "bad" ? "nightmare" : "sleep";
  const mood: Mood = lifted ? "lift" : jump !== null ? "jump" : sad ? "sad" : waving ? "wave" : wake ? "wake" : rest === 2 ? "sit" : rest === 3 ? "sleepy" : rest === 4 ? sleepMood : act ?? (focused ? "smile" : "idle");
  const say = lifted ? "" : jump !== null ? jump : sad ? c.trapped : waving ? c.bye : note ? note : rest === 3 ? c.yawn : "";

  const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), Math.max(lo, hi));
  const setLook = (x: number, y: number) => {
    svg.current?.style.setProperty("--lx", x.toFixed(3));
    svg.current?.style.setProperty("--ly", y.toFixed(3));
  };
  const later = useCallback((key: string, fn: () => void, ms: number) => {
    clearTimeout(timers.current[key]);
    timers.current[key] = setTimeout(fn, ms);
  }, []);
  const cancel = useCallback((key: string) => clearTimeout(timers.current[key]), []);
  const lock = (ms: number) => { lockUntil.current = Math.max(lockUntil.current, Date.now() + ms); };

  // Ukuran kotak, panel awal ("rumah"), dan wilayah yang boleh dijelajahi tokoh:
  // selama masih di panel awal ia hanya berjalan di panel itu; setelah dikeluarkan ia bebas di seluruh kotak.
  const region = useCallback(() => {
    const card = box.current, st = stage.current, ch = charEl.current;
    if (!card || !st || !ch) return null;
    const cr = card.getBoundingClientRect(), sr = st.getBoundingClientRect();
    const w = ch.offsetWidth, h = ch.offsetHeight;
    const sb = { l: sr.left - cr.left, t: sr.top - cr.top, r: sr.right - cr.left, b: sr.bottom - cr.top };
    const home = { x: sb.l + (sr.width - w) / 2, y: sb.b - h - 10 };
    const area = freeRef.current
      ? { x0: 0, x1: cr.width - w, y0: 0, y1: cr.height - h }
      : { x0: sb.l + 6, x1: sb.r - w - 6, y0: sb.t + 8, y1: sb.b - h - 10 };
    return { cr, w, h, sb, home, area };
  }, []);

  // Posisi tokoh yang sebenarnya saat ini (termasuk di tengah langkah).
  const curPos = () => {
    const ch = charEl.current, card = box.current;
    if (!ch || !card) return { x: 0, y: 0 };
    const r = ch.getBoundingClientRect(), cr = card.getBoundingClientRect();
    return { x: r.left - cr.left, y: r.top - cr.top };
  };

  const place = useCallback(() => {
    const g = region();
    if (!g) return;
    setPos((p) => (readyRef.current ? { x: clamp(p.x, g.area.x0, g.area.x1), y: clamp(p.y, g.area.y0, g.area.y1) } : g.home));
    readyRef.current = true;
    setReady(true);
  }, [region]);

  const endAct = useCallback(() => {
    cancel("act");
    actRef.current = null;
    setAct(null);
    setLook(0, 0);
    restUntil.current = Date.now() + 600 + Math.random() * 1400;
  }, [cancel]);
  const startAct = (a: Act, ms: number) => {
    actRef.current = a;
    setAct(a);
    later("act", endAct, ms);
  };
  // Hentikan aktivitas yang sedang berjalan; kalau sedang berjalan, tokoh berhenti di tempatnya.
  const stopAct = () => {
    if (!actRef.current) return;
    if (actRef.current === "walk") {
      setWalkMs(0);
      setPos(curPos());
    }
    endAct();
  };

  const cheer = (text: string, ms: number) => {
    setJump(text);
    lock(ms + 300);
    later("jump", () => setJump(null), ms);
  };
  const sadFor = (ms: number) => {
    setSad(true);
    lock(ms + 300);
    later("sad", () => setSad(false), ms);
  };

  // Tanda pengunjung masih aktif. Kalau tokoh sedang duduk, mengantuk, atau tidur, ia kaget dulu lalu kembali siaga.
  const bump = useCallback(() => {
    lastActive.current = Date.now();
    cycle.current = Date.now();
    if (restRef.current > 0) {
      restRef.current = 0;
      setRest(0);
      dreamRef.current = null;
      setDream(null);
      setNote("");
      setWake(true);
      lockUntil.current = Math.max(lockUntil.current, Date.now() + 1000);
      later("wake", () => setWake(false), 1000);
    }
  }, [later]);

  // Mimpi buruk: tokoh terbangun mendadak, kaget dan berkeringat dingin, lalu kembali beraktivitas.
  const abruptWake = () => {
    restRef.current = 0;
    setRest(0);
    dreamRef.current = null;
    setDream(null);
    cycle.current = Date.now();
    setScared(true);
    setNote(c.nightmare);
    setWake(true);
    lock(1500);
    later("wake", () => setWake(false), 1300);
    later("note", () => { setNote(""); setScared(false); }, 2800);
  };
  // Mimpi indah: setelah cukup lama tidur nyenyak, tokoh bangun sendiri dengan peregangan lalu jalan-jalan lagi.
  const naturalWake = () => {
    restRef.current = 0;
    setRest(0);
    dreamRef.current = null;
    setDream(null);
    cycle.current = Date.now();
    setNote(c.sweet);
    lock(3200);
    startAct("stretch", 3000);
    later("note", () => setNote(""), 3200);
  };

  // Memilih kegiatan acak: jalan-jalan, celingukan, joget, dengar musik, peregangan, atau bengong.
  const pick = () => {
    const g = region();
    if (!g) return;
    const r = Math.random();
    const kind: Act = r < 0.4 ? "walk" : r < 0.52 ? "look" : r < 0.68 ? "vibe" : r < 0.82 ? "dance" : r < 0.92 ? "stretch" : "daze";
    if (kind === "walk") {
      // Pilih titik tujuan ke arah mana pun (atas, bawah, kiri, kanan, serong) di dalam wilayahnya.
      const cur = curPos(), a = g.area, f = freeRef.current;
      let tx = cur.x, ty = cur.y, dist = 0;
      for (let i = 0; i < 4 && dist < 60; i++) {
        // Di panel awal tujuan tersebar merata di seluruh panel; setelah bebas, tujuan dipilih di sekitar posisinya sekarang.
        tx = f ? clamp(cur.x + (Math.random() * 2 - 1) * 420, a.x0, a.x1) : a.x0 + Math.random() * Math.max(0, a.x1 - a.x0);
        ty = f ? clamp(cur.y + (Math.random() * 2 - 1) * 240, a.y0, a.y1) : a.y0 + Math.random() * Math.max(0, a.y1 - a.y0);
        dist = Math.hypot(tx - cur.x, ty - cur.y);
      }
      if (dist < 60) { setLook(0, 0); startAct("look", 2800); return; }
      const ms = Math.min(Math.max((dist / 95) * 1000, 900), 5500);
      setWalkMs(ms);
      setPos({ x: tx, y: ty });
      setLook(((tx - cur.x) / dist) * 0.9, ((ty - cur.y) / dist) * 0.9);
      startAct("walk", ms);
      return;
    }
    startAct(kind, kind === "look" ? 3200 : kind === "dance" ? 3600 : kind === "vibe" ? 4200 : kind === "stretch" ? 2800 : 3200);
  };

  useEffect(() => {
    place();
    const ro = new ResizeObserver(place);
    if (box.current) ro.observe(box.current);
    if (stage.current) ro.observe(stage.current);
    const tm = timers.current;
    return () => { ro.disconnect(); Object.values(tm).forEach(clearTimeout); };
  }, [place]);

  // "Sutradara" tokoh: tiap 0,35 detik memutuskan ia sedang apa. Siklusnya: beraktivitas → duduk → mengantuk →
  // tidur dan bermimpi (indah: tidur nyenyak lalu bangun sendiri; buruk: terbangun kaget) → beraktivitas lagi.
  useEffect(() => {
    lastActive.current = Date.now();
    cycle.current = Date.now();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setInterval(() => {
      const now = Date.now();
      if (drag.current) { lastActive.current = now; cycle.current = now; return; }
      const idle = now - lastActive.current;
      const cyc = now - cycle.current;
      const st = cyc > 28000 ? 4 : cyc > 20000 ? 3 : cyc > 14000 ? 2 : 0;
      if (st !== restRef.current) {
        restRef.current = st;
        setRest(st);
        if (st > 0) stopAct();
        if (st === 4) { sleepStart.current = now; plan.current = Math.random() < 0.4 ? "bad" : "sweet"; }
      }
      if (st === 4) {
        const slept = now - sleepStart.current;
        if (!dreamRef.current && slept > 3000) { dreamRef.current = plan.current; setDream(plan.current); }
        if (plan.current === "bad" && slept > 6800) { abruptWake(); return; }
        if (plan.current === "sweet" && slept > 20000) { naturalWake(); return; }
      }
      if (st > 0 || now < lockUntil.current) return;
      // Pengunjung sedang aktif di dalam kotak: tokoh memperhatikan, bukan jalan-jalan.
      if ((insideRef.current || focusedRef.current) && idle < 6000) { stopAct(); return; }
      if (reduce || actRef.current || now < restUntil.current) return;
      pick();
    }, 350);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Mata dan kepala mengikuti kursor selama kursor ada di dalam kotak; spotlight ikut bergerak.
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    box.current?.style.setProperty("--mx", `${e.clientX - r.left}px`);
    box.current?.style.setProperty("--my", `${e.clientY - r.top}px`);
    insideRef.current = true;
    bump();
    const ch = charEl.current;
    if (!ch) return;
    const cr = ch.getBoundingClientRect();
    const x = e.clientX - (cr.left + cr.width / 2), y = e.clientY - (cr.top + cr.height * 0.4);
    const d = Math.hypot(x, y) || 1, k = Math.min(d / 140, 1);
    setLook((x / d) * k, (y / d) * k);
  };
  // Kursor masuk: tokoh senang dan loncat-loncat (kalau sedang tidur, bangun dulu).
  const onEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    insideRef.current = true;
    cancel("wave");
    setWaving(false);
    const sleeping = restRef.current > 0;
    bump();
    stopAct();
    if (Date.now() > greetCool.current && !drag.current) {
      greetCool.current = Date.now() + 5000;
      lock(sleeping ? 2800 : 2000);
      later("greet", () => cheer(c.hi, 1700), sleeping ? 1000 : 0);
    }
  };
  // Kursor keluar: tokoh melambaikan tangan (hanya untuk mouse), lalu kembali sibuk sendiri.
  const onLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || drag.current) return;
    insideRef.current = false;
    lastActive.current = Date.now();
    cancel("greet");
    stopAct();
    setLook(0, 0);
    setWaving(true);
    lock(2600);
    later("wave", () => setWaving(false), 2400);
  };

  // Seret tokoh. Posisinya selalu dibatasi ukuran kotak, jadi ia tidak bisa keluar dari kotak Connect With Me.
  const dragStart = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !box.current) return;
    e.preventDefault();
    const cr = box.current.getBoundingClientRect();
    stopAct();
    cancel("greet"); cancel("jump"); cancel("sad");
    setJump(null);
    setSad(false);
    const cur = curPos();
    setWalkMs(0);
    setPos(cur);
    drag.current = { dx: e.clientX - cr.left - cur.x, dy: e.clientY - cr.top - cur.y, sx: e.clientX, sy: e.clientY, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
    bump();
    setHoming(false);
    setLifted(true);
    setLook(0, 0);
  };
  const dragMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current, card = box.current, ch = charEl.current;
    if (!d || !card || !ch) return;
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 6) d.moved = true;
    const cr = card.getBoundingClientRect();
    setPos({ x: clamp(e.clientX - cr.left - d.dx, 0, cr.width - ch.offsetWidth), y: clamp(e.clientY - cr.top - d.dy, 0, cr.height - ch.offsetHeight) });
  };
  // Dilepas di luar panel awal = bebas dan senang (loncat-loncat); dilepas kembali di panel = terkurung lagi dan sedih.
  const dragEnd = () => {
    const d = drag.current;
    drag.current = null;
    setLifted(false);
    if (!d) return;
    bump();
    if (!d.moved) return;
    const g = region();
    if (!g) return;
    const cur = curPos();
    const cx = cur.x + g.w / 2, cy = cur.y + g.h / 2;
    const inStage = cx >= g.sb.l && cx <= g.sb.r && cy >= g.sb.t && cy <= g.sb.b;
    if (inStage) {
      const wasFree = freeRef.current;
      freeRef.current = false;
      setFree(false);
      const a = region()!.area;
      setHoming(true);
      setPos({ x: clamp(cur.x, a.x0, a.x1), y: clamp(cur.y, a.y0, a.y1) });
      later("homing", () => setHoming(false), 700);
      if (wasFree) sadFor(4500);
    } else {
      freeRef.current = true;
      setFree(true);
      cheer(c.yay, 2600);
    }
  };
  // Tombol "Kembalikan": tokoh dikembalikan ke panel awal dan merasa sedih karena terkurung lagi.
  const bringHome = () => {
    stopAct();
    freeRef.current = false;
    setFree(false);
    const g = region();
    if (!g) return;
    bump();
    setWalkMs(0);
    setHoming(true);
    setPos(g.home);
    later("homing", () => setHoming(false), 750);
    sadFor(4500);
  };

  // Jam setempat (WIB) ditulis di browser supaya tidak berbeda dengan hasil render server.
  useEffect(() => {
    const locale = lang === "id" ? "id-ID" : lang === "de" ? "de-DE" : "en-GB";
    const tick = () => setTime(new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" }).format(new Date()));
    tick();
    const timer = setInterval(tick, 30000);
    return () => clearInterval(timer);
  }, [lang]);

  // Tanpa backend: formulir membuka aplikasi email pengunjung dengan pesan yang sudah terisi.
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent(fill(c.subject, { topic: c.topics[topic], name: String(d.get("nama")) }));
    const body = encodeURIComponent(`${d.get("pesan")}\n\n${c.greet}\n${d.get("nama")}\n${d.get("email")}`);
    bump();
    cheer(c.thanks, 2800);
    window.location.href = `${SOCIAL_LINKS.email.url}?subject=${subject}&body=${body}`;
  };

  return (
    <div ref={box} onPointerMove={onMove} onPointerEnter={onEnter} onPointerLeave={onLeave} className="group relative isolate overflow-hidden rounded-3xl border border-line bg-card">
      <style>{CSS}</style>

      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(520px_circle_at_var(--mx,50%)_var(--my,50%),color-mix(in_srgb,var(--accent)_16%,transparent),transparent_45%)]" />
      {/* Latar: cahaya bergerak + kisi tipis */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="c-blob absolute -left-24 -top-28 h-80 w-80 rounded-full bg-accent/25 blur-3xl" />
        <div className="c-blob b absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(var(--fg)_1px,transparent_1px),linear-gradient(90deg,var(--fg)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_30%_30%,#000,transparent_70%)]" />
      </div>

      <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:p-14">
        {/* Kiri: sapaan, fokus, tautan sosial */}
        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-3.5 py-1.5 text-xs font-medium backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {c.badge}
            </span>
            <span className="inline-flex items-center gap-3 rounded-full border border-line bg-bg/60 px-3.5 py-1.5 font-mono text-xs text-muted backdrop-blur">
              <span className="inline-flex items-center gap-1.5"><MapPin size={12} aria-hidden />Jambi, ID</span>
              {time && <span className="inline-flex items-center gap-1.5" title={c.localTime}><Clock size={12} aria-hidden />{time} WIB</span>}
            </span>
          </div>

          <h3 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
            {c.h1}{" "}
            <span className="c-grad bg-gradient-to-r from-accent via-violet-400 to-accent bg-clip-text text-transparent">{c.h2}</span>
          </h3>
          <p className="mt-5 max-w-lg leading-relaxed text-muted">{c.intro}</p>

          <div ref={stage} className="relative mt-8 h-64 overflow-hidden rounded-2xl border border-line bg-bg/50 backdrop-blur sm:h-72">
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-accent/10 to-transparent" />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] text-fg opacity-[0.07] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_top,#000,transparent)]" />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[38%] h-px bg-line" />
            <div className="absolute left-4 top-3 z-10 font-mono text-[11px] text-muted">
              {free ? (
                <button type="button" onClick={bringHome} className="rounded-md border border-line px-2 py-1 transition hover:border-accent/60 hover:text-accent">↺ {c.home}</button>
              ) : (
                c.drag
              )}
            </div>
          </div>

          <ul className="mt-5 grid gap-3 sm:grid-cols-3 lg:mt-auto lg:grid-cols-1 lg:pt-5 xl:grid-cols-3">
            {c.focus.map(({ title, text }, i) => (
              <li key={title} className="group h-full rounded-2xl border border-line bg-bg/50 p-4 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg hover:shadow-accent/10">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-on">
                  {createElement(FOCUS_ICONS[i], { size: 18 })}
                </span>
                <p className="mt-3 text-sm font-semibold">{title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Kanan: formulir dengan bingkai gradasi berputar */}
        <div className="c-border rounded-3xl p-px shadow-2xl shadow-accent/10">
          <form onSubmit={send} onFocus={() => { bump(); focusedRef.current = true; setFocused(true); }} onKeyDown={bump} onInput={bump} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) { focusedRef.current = false; setFocused(false); } }} className="flex h-full flex-col gap-6 rounded-[calc(1.5rem-1px)] bg-card/95 p-6 backdrop-blur-xl sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent text-on shadow-lg shadow-accent/30"><Send size={20} aria-hidden /></span>
              <div>
                <h4 className="text-xl font-bold">{c.formTitle}</h4>
                <p className="mt-1 text-sm text-muted">{c.formIntro}</p>
              </div>
            </div>

            <fieldset>
              <legend className={LABEL}>{c.topic}</legend>
              <div className="flex flex-wrap gap-2">
                {c.topics.map((label, i) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={topic === i}
                    onClick={() => setTopic(i)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition duration-200 ${topic === i ? "border-accent bg-accent font-semibold text-on shadow-md shadow-accent/25" : "border-line text-muted hover:-translate-y-0.5 hover:border-accent/60 hover:text-fg"}`}
                  >
                    {createElement(TOPIC_ICONS[i], { size: 14 })}
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="c-nama" className={LABEL}>{c.name}</label>
                <input id="c-nama" name="nama" required autoComplete="name" placeholder={c.namePh} className="field" />
              </div>
              <div>
                <label htmlFor="c-email" className={LABEL}>{c.email}</label>
                <input id="c-email" name="email" type="email" required autoComplete="email" placeholder={c.emailPh} className="field" />
              </div>
            </div>

            <div className="flex flex-1 flex-col">
              <div className="flex items-end justify-between">
                <label htmlFor="c-pesan" className={LABEL}>{c.message}</label>
                <span className="mb-2 font-mono text-xs text-muted">{msg.length}/{MAX}</span>
              </div>
              <textarea
                id="c-pesan"
                name="pesan"
                required
                rows={5}
                maxLength={MAX}
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder={c.msgPh}
                className="field min-h-32 flex-1 resize-none"
              />
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-line" aria-hidden>
                <div className="h-full rounded-full bg-gradient-to-r from-accent to-violet-400 transition-all duration-300" style={{ width: `${(msg.length / MAX) * 100}%` }} />
              </div>
            </div>

            <button className="btn c-shine group justify-center rounded-2xl py-4 text-base shadow-lg shadow-accent/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/40">
              <Send size={16} aria-hidden />
              {c.send}
              <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden />
            </button>
          </form>
        </div>
      </div>

      {/* Tokoh: bisa diseret, tapi tidak bisa keluar dari kotak ini */}
      <div
        ref={charEl}
        onPointerDown={dragStart}
        onPointerMove={dragMove}
        onPointerUp={dragEnd}
        onPointerCancel={dragEnd}
        onLostPointerCapture={dragEnd}
        title={c.drag}
        style={{ transform: `translate(${pos.x}px, ${pos.y}px)`, opacity: ready ? 1 : 0, transition: act === "walk" && walkMs > 0 ? `transform ${walkMs}ms linear` : homing ? "transform .7s cubic-bezier(.2,.9,.25,1)" : "none" }}
        className={`absolute left-0 top-0 z-30 h-[148px] w-[104px] touch-none select-none ${lifted ? "cursor-grabbing" : "cursor-grab"}`}
      >
        {say && (
          <span className={`pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-card px-3 py-1 text-xs font-semibold shadow-lg ${pos.y < 44 ? "top-full mt-1" : "bottom-full mb-1"}`}>{say}</span>
        )}
        <Buddy mood={mood} rootRef={svg} scared={scared} />
      </div>

      {/* Pita teknologi berjalan */}
      <div className="c-marquee border-t border-line bg-bg/40 py-4" aria-hidden>
        <div className="c-track font-mono text-sm text-muted">
          {[...STACK, ...STACK].map((s, i) => (
            <span key={i} className="mx-5 inline-flex items-center gap-5">{s}<span className="text-accent">✦</span></span>
          ))}
        </div>
      </div>
    </div>
  );
}