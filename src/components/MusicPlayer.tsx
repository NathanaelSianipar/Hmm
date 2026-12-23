"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Link2, ListMusic, Music, Pause, Play, Plus, SkipBack, SkipForward, Trash2, Upload, Volume2, VolumeX } from "lucide-react";
import { MUSIC_PLAYLIST, type Track } from "@/config";
import { fill, useI18n } from "@/i18n";

type Item = Track & { id: string; added?: boolean; blob?: boolean };

const CSS = `
.eq{display:flex;align-items:flex-end;gap:2px;height:14px}
.eq i{display:block;width:3px;height:100%;border-radius:2px;background:currentColor;transform-origin:bottom;transform:scaleY(.3)}
.eq[data-on="true"] i{animation:eq 0.9s ease-in-out infinite}
.eq[data-on="true"] i:nth-child(2){animation-delay:-.3s}
.eq[data-on="true"] i:nth-child(3){animation-delay:-.6s}
@keyframes eq{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
.range{-webkit-appearance:none;appearance:none;height:4px;border-radius:999px;background:var(--line);cursor:pointer;accent-color:var(--accent)}
.range::-webkit-slider-thumb{-webkit-appearance:none;width:12px;height:12px;border-radius:50%;background:var(--accent)}
.range::-moz-range-thumb{width:12px;height:12px;border:0;border-radius:50%;background:var(--accent)}
.mp-pulse{animation:mp-pulse 2.2s ease-out infinite}
@keyframes mp-pulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--accent) 45%,transparent)}100%{box-shadow:0 0 0 11px transparent}}
@media (prefers-reduced-motion:reduce){.eq[data-on="true"] i{animation:none;transform:scaleY(.7)}.mp-pulse{animation:none}}
`;

const fmt = (s: number) => (Number.isFinite(s) && s > 0 ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");
const baseName = (n: string) => n.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();

// Browser memblokir putar otomatis, jadi lagu baru berbunyi setelah pengunjung menekan tombol putar.
export default function MusicPlayer() {
  const { t } = useI18n();
  const m = t.music;
  const audio = useRef<HTMLAudioElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const wantPlay = useRef(false);
  const uid = useRef(0);
  const [tracks, setTracks] = useState<Item[]>(() => MUSIC_PLAYLIST.map((t, i) => ({ ...t, id: `cfg-${i}` })));
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState<Set<string>>(new Set());
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [open, setOpen] = useState(false);
  // Pemutar mengecil jadi tombol bulat kalau tidak disentuh, dan melebar saat kursor di atasnya, ada fokus keyboard,
  // disentuh/diketuk, playlist terbuka, atau lagu berganti.
  const [awake, setAwake] = useState(false);
  const [kbd, setKbd] = useState(false);
  const sleepT = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hold = () => { clearTimeout(sleepT.current); setAwake(true); };
  const sleepSoon = (ms = 600) => { clearTimeout(sleepT.current); sleepT.current = setTimeout(() => setAwake(false), ms); };
  const wake = (ms = 3200) => { hold(); sleepSoon(ms); };
  const expanded = awake || open || kbd;
  const [form, setForm] = useState(false);
  const [draft, setDraft] = useState({ title: "", artist: "", src: "" });

  const cur: Item | undefined = tracks[index];
  const bad = !!cur && missing.has(cur.id);
  const blobs = useRef<string[]>([]);

  useEffect(() => { if (audio.current) audio.current.volume = volume; }, [volume]);
  useEffect(() => () => blobs.current.forEach((u) => URL.revokeObjectURL(u)), []);

  // Pindah lagu: lanjutkan putar kalau sebelumnya sedang memutar.
  useEffect(() => {
    const a = audio.current;
    if (!a || !cur) return;
    setTime(0); setDuration(0);
    if (wantPlay.current) { a.play().catch(() => setPlaying(false)); wake(2800); }
  }, [cur?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Info lagu di layar kunci / tombol media perangkat.
  useEffect(() => {
    if (!cur || typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({ title: cur.title, artist: cur.artist });
  }, [cur]);

  const go = (i: number, play = true) => {
    if (!tracks.length) return;
    wantPlay.current = play;
    setIndex(((i % tracks.length) + tracks.length) % tracks.length);
    if (tracks.length === 1 && play) { const a = audio.current; if (a) { a.currentTime = 0; a.play().catch(() => setPlaying(false)); } }
  };

  const toggle = async () => {
    const a = audio.current;
    if (!a || !cur || bad) return;
    if (a.paused) {
      wantPlay.current = true;
      try { await a.play(); } catch { setPlaying(false); }
    } else {
      wantPlay.current = false;
      a.pause();
    }
  };

  const addFiles = (files: FileList | null) => {
    if (!files?.length) return;
    const items: Item[] = [];
    Array.from(files).forEach((f) => {
      if (!f.type.startsWith("audio/")) return;
      const url = URL.createObjectURL(f);
      blobs.current.push(url);
      items.push({ id: `add-${uid.current++}`, title: baseName(f.name) || m.untitled, artist: m.fromDevice, src: url, added: true, blob: true });
    });
    if (!items.length) return;
    const first = tracks.length;
    setTracks((t) => [...t, ...items]);
    wantPlay.current = true;
    setIndex(first);
  };

  const addUrl = () => {
    const src = draft.src.trim();
    if (!/^(https?:\/\/|\/)/i.test(src)) return;
    const item: Item = { id: `add-${uid.current++}`, title: draft.title.trim() || baseName(src.split("/").pop() ?? "") || m.untitled, artist: draft.artist.trim() || m.linkArtist, src, added: true };
    const first = tracks.length;
    setTracks((t) => [...t, item]);
    setDraft({ title: "", artist: "", src: "" });
    setForm(false);
    wantPlay.current = true;
    setIndex(first);
  };

  const remove = (i: number) => {
    const t = tracks[i];
    if (!t?.added) return;
    if (t.blob) URL.revokeObjectURL(t.src);
    const next = tracks.filter((_, n) => n !== i);
    if (i === index) {
      audio.current?.pause();
      wantPlay.current = false;
      setPlaying(false);
    }
    setTracks(next);
    setIndex((n) => (i < n ? n - 1 : Math.min(n, Math.max(next.length - 1, 0))));
  };

  return (
    <div className="fixed bottom-4 left-4 z-40 flex max-w-[calc(100vw-2rem)] flex-col items-start gap-2">
      <style>{CSS}</style>
      <audio
        ref={audio}
        src={cur?.src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => go(index + 1)}
        onError={() => { if (cur) setMissing((m) => new Set(m).add(cur.id)); setPlaying(false); }}
        onCanPlay={() => { if (cur) setMissing((m) => { if (!m.has(cur.id)) return m; const n = new Set(m); n.delete(cur.id); return n; }); }}
      />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="box w-80 max-w-full origin-bottom-left p-4 shadow-2xl backdrop-blur"
            role="region"
            aria-label={m.player}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-semibold">{cur?.title ?? m.empty}</p>
                <p className="truncate text-xs text-muted">{bad ? m.missing : cur?.artist ?? m.addHint}</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label={m.close} className="shrink-0 rounded p-1 text-muted hover:text-accent"><ChevronDown size={18} /></button>
            </div>

            <div className="mt-3 flex items-center gap-2 font-mono text-[11px] text-muted">
              <span className="w-8 text-right">{fmt(time)}</span>
              <input
                type="range" min={0} max={duration || 0} step={0.1} value={Math.min(time, duration || 0)} disabled={!duration}
                onChange={(e) => { const a = audio.current; if (a) { a.currentTime = Number(e.target.value); setTime(a.currentTime); } }}
                aria-label={m.seek} className="range min-w-0 flex-1 disabled:opacity-50"
              />
              <span className="w-8">{fmt(duration)}</span>
            </div>

            <div className="mt-2 flex items-center justify-center gap-3">
              <button type="button" onClick={() => go(index - 1, playing)} disabled={tracks.length < 2} aria-label={m.prev} className="rounded p-2 hover:text-accent disabled:opacity-40"><SkipBack size={18} /></button>
              <button type="button" onClick={toggle} disabled={!cur || bad} aria-label={playing ? m.pause : m.play} className="grid h-11 w-11 place-items-center rounded-full bg-accent text-on disabled:opacity-50">
                {playing ? <Pause size={18} /> : <Play size={18} className="translate-x-px" />}
              </button>
              <button type="button" onClick={() => go(index + 1, playing)} disabled={tracks.length < 2} aria-label={m.next} className="rounded p-2 hover:text-accent disabled:opacity-40"><SkipForward size={18} /></button>
            </div>

            <div className="mt-2 flex items-center gap-2 text-muted">
              <button type="button" onClick={() => setVolume((v) => (v > 0 ? 0 : 0.5))} aria-label={volume > 0 ? m.mute : m.unmute} className="hover:text-accent">
                {volume > 0 ? <Volume2 size={16} /> : <VolumeX size={16} />}
              </button>
              <input type="range" min={0} max={1} step={0.01} value={volume} onChange={(e) => setVolume(Number(e.target.value))} aria-label={m.volume} className="range w-full" />
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
              <span className="flex items-center gap-1.5 text-xs font-semibold"><ListMusic size={14} />{m.playlist} ({tracks.length})</span>
              <div className="flex gap-1">
                <button type="button" onClick={() => fileInput.current?.click()} aria-label={m.addDeviceAria} title={m.addDevice} className="rounded p-1.5 text-muted hover:text-accent"><Upload size={15} /></button>
                <button type="button" onClick={() => setForm((f) => !f)} aria-expanded={form} aria-label={m.addLinkAria} title={m.addLink} className={`rounded p-1.5 hover:text-accent ${form ? "text-accent" : "text-muted"}`}><Link2 size={15} /></button>
              </div>
              <input ref={fileInput} type="file" accept="audio/*" multiple hidden onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
            </div>

            {form && (
              <div className="mt-2 space-y-2">
                <input className="field !py-1.5 text-sm" placeholder={m.titlePh} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
                <input className="field !py-1.5 text-sm" placeholder={m.artistPh} value={draft.artist} onChange={(e) => setDraft({ ...draft, artist: e.target.value })} />
                <input className="field !py-1.5 text-sm" placeholder={m.urlPh} value={draft.src} onChange={(e) => setDraft({ ...draft, src: e.target.value })} onKeyDown={(e) => { if (e.key === "Enter") addUrl(); }} />
                <button type="button" onClick={addUrl} className="btn w-full justify-center"><Plus size={15} />{m.add}</button>
              </div>
            )}

            <ul className="mt-2 max-h-44 space-y-1 overflow-y-auto pr-1">
              {tracks.map((tr, i) => {
                const on = i === index;
                return (
                  <li key={tr.id} className={`flex items-center gap-1 rounded-lg ${on ? "bg-accent/10" : "hover:bg-line/50"}`}>
                    <button type="button" onClick={() => (on ? toggle() : go(i))} className="flex min-w-0 flex-1 items-center gap-2 px-2 py-1.5 text-left">
                      <span className="grid w-4 shrink-0 place-items-center text-accent">
                        {on && playing ? <span className="eq" data-on aria-hidden><i /><i /><i /></span> : on ? <Play size={12} /> : <span className="text-xs text-muted">{i + 1}</span>}
                      </span>
                      <span className="min-w-0 leading-tight">
                        <span className={`block truncate text-sm ${on ? "font-semibold text-accent" : ""}`}>{tr.title}</span>
                        <span className="block truncate text-xs text-muted">{missing.has(tr.id) ? m.notFoundShort : tr.artist}</span>
                      </span>
                    </button>
                    {tr.added && (
                      <button type="button" onClick={() => remove(i)} aria-label={fill(m.remove, { title: tr.title })} className="shrink-0 rounded p-1.5 text-muted hover:text-accent"><Trash2 size={14} /></button>
                    )}
                  </li>
                );
              })}
              {!tracks.length && <li className="px-2 py-3 text-center text-xs text-muted">{m.none}</li>}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="box flex items-center shadow-lg backdrop-blur transition-all duration-300 hover:border-accent"
        style={{ borderRadius: expanded ? 14 : 999, padding: expanded ? 8 : 6 }}
        onPointerEnter={(e) => e.pointerType === "mouse" && hold()}
        onPointerLeave={(e) => e.pointerType === "mouse" && sleepSoon()}
        onPointerDown={(e) => e.pointerType !== "mouse" && wake(3500)}
        onFocus={(e) => (e.target as HTMLElement).matches(":focus-visible") && setKbd(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setKbd(false); }}
      >
        <button
          type="button"
          onClick={() => { toggle(); wake(); }}
          disabled={!cur || bad}
          title={cur ? `${cur.title} · ${cur.artist}` : undefined}
          aria-label={playing ? fill(m.pauseNamed, { title: cur?.title ?? "" }) : `${cur ? fill(m.playNamed, { title: cur.title }) : m.playMusic}${cur ? fill(m.by, { artist: cur.artist }) : ""}`}
          aria-pressed={playing}
          className="flex min-w-0 items-center disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-on ${playing && !expanded ? "mp-pulse" : ""}`}>
            {playing ? <Pause size={16} /> : <Play size={16} className="translate-x-px" />}
          </span>
          <span className="overflow-hidden transition-[max-width,opacity] duration-300" style={{ maxWidth: expanded ? 280 : 0, opacity: expanded ? 1 : 0 }} aria-hidden>
            <span className="flex items-center gap-3 pl-3 pr-2">
              <span className="min-w-0 text-left leading-tight">
                <span className="block max-w-[10rem] truncate text-sm font-semibold">{!cur ? m.empty : bad ? m.fileMissingMini : cur.title}</span>
                <span className="block max-w-[10rem] truncate text-xs text-muted">{!cur ? m.pressList : bad ? m.putIn : cur.artist}</span>
              </span>
              {bad || !cur ? <Music size={16} className="shrink-0 text-muted" aria-hidden /> : (
                <span className="eq shrink-0 text-accent" data-on={playing} aria-hidden><i /><i /><i /></span>
              )}
            </span>
          </span>
        </button>
        <span className="overflow-hidden transition-[max-width,opacity] duration-300" style={{ maxWidth: expanded ? 56 : 0, opacity: expanded ? 1 : 0 }}>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={m.openPlaylist} className={`shrink-0 rounded-lg p-2 hover:text-accent ${open ? "text-accent" : "text-muted"}`}>
            <ListMusic size={18} />
          </button>
        </span>
      </div>
    </div>
  );
}