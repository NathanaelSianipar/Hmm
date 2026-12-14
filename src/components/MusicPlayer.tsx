"use client";

import { useRef, useState } from "react";
import { Music, Pause, Play } from "lucide-react";
import { MUSIC } from "@/config";

const CSS = `
.eq{display:flex;align-items:flex-end;gap:2px;height:14px}
.eq i{display:block;width:3px;height:100%;border-radius:2px;background:currentColor;transform-origin:bottom;transform:scaleY(.3)}
.eq[data-on="true"] i{animation:eq 0.9s ease-in-out infinite}
.eq[data-on="true"] i:nth-child(2){animation-delay:-.3s}
.eq[data-on="true"] i:nth-child(3){animation-delay:-.6s}
@keyframes eq{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
@media (prefers-reduced-motion:reduce){.eq[data-on="true"] i{animation:none;transform:scaleY(.7)}}
`;

// Browser memblokir putar otomatis, jadi lagu baru berbunyi setelah pengunjung menekan tombol putar.
export default function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);

  const toggle = async () => {
    const a = audio.current;
    if (!a || missing) return;
    if (a.paused) {
      a.volume = 0.5;
      try { await a.play(); } catch { setPlaying(false); }
    } else {
      a.pause();
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-[calc(100vw-2rem)]">
      <style>{CSS}</style>
      <audio
        ref={audio}
        src={MUSIC.src}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => { setMissing(true); setPlaying(false); }}
      />
      <button
        type="button"
        onClick={toggle}
        disabled={missing}
        aria-label={playing ? `Jeda ${MUSIC.title}` : `Putar ${MUSIC.title} oleh ${MUSIC.artist}`}
        aria-pressed={playing}
        className="box flex items-center gap-3 py-2 pl-2 pr-4 shadow-lg backdrop-blur transition hover:border-accent disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-on">
          {playing ? <Pause size={16} /> : <Play size={16} className="translate-x-px" />}
        </span>
        <span className="min-w-0 text-left leading-tight">
          <span className="block truncate text-sm font-semibold">{missing ? "File lagu belum ada" : MUSIC.title}</span>
          <span className="block truncate text-xs text-muted">{missing ? "Taruh di public/music" : MUSIC.artist}</span>
        </span>
        {missing ? <Music size={16} className="shrink-0 text-muted" aria-hidden /> : (
          <span className="eq shrink-0 text-accent" data-on={playing} aria-hidden><i /><i /><i /></span>
        )}
      </button>
    </div>
  );
}
