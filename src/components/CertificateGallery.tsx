"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export type Cert = { src: string; title: string; text?: string; time?: string; cat?: string };

const PER_PAGE = 10; // jumlah sertifikat per halaman; sisanya pindah ke halaman berikutnya

export default function CertificateGallery({ items }: { items: Cert[] }) {
  const [cat, setCat] = useState("Semua");
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const cats = useMemo(() => ["Semua", ...Array.from(new Set(items.map((i) => i.cat).filter(Boolean) as string[]))], [items]);
  const list = useMemo(() => items.filter((i) => cat === "Semua" || i.cat === cat), [items, cat]);
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const start = (Math.min(page, pages) - 1) * PER_PAGE;
  const shown = list.slice(start, start + PER_PAGE);

  const goTo = (n: number) => {
    setPage(n);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const move = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = prev;
    };
  }, [open, move]);

  if (!items.length) {
    return (
      <div className="box p-8 text-center text-muted">
        <p>Belum ada foto sertifikat.</p>
        <p className="mt-1 font-mono text-xs">Taruh foto di <span className="text-accent">public/sertifikat/</span> lalu muat ulang.</p>
      </div>
    );
  }

  const current = open !== null ? list[open] : null;

  return (
    <div ref={top} className="scroll-mt-28">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          <span className="font-mono font-bold text-accent">{list.length}</span> sertifikat
          {pages > 1 && <span> · halaman {Math.min(page, pages)} dari {pages}</span>}
        </p>
        {cats.length > 2 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={cat === c}
                onClick={() => { setCat(c); setPage(1); }}
                className={`rounded-full border px-3.5 py-1 text-sm transition ${cat === c ? "border-accent bg-accent font-semibold text-on" : "border-line text-muted hover:border-accent hover:text-accent"}`}
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c, i) => (
          <article key={c.src} className="box group overflow-hidden transition hover:-translate-y-1 hover:border-accent">
            <button type="button" onClick={() => setOpen(start + i)} aria-label={`Perbesar ${c.title}`} className="relative block w-full cursor-zoom-in">
              <Image src={c.src} alt={c.title} width={600} height={420} unoptimized loading="lazy" className="aspect-[10/7] w-full border-b border-line bg-white object-contain" />
              <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-lg bg-bg/80 opacity-0 backdrop-blur transition group-hover:opacity-100">
                <Expand size={15} />
              </span>
            </button>
            <div className="p-5">
              <h3 className="font-semibold">{c.title}</h3>
              {c.text && <p className="mt-1 text-sm text-muted">{c.text}</p>}
              {(c.time || c.cat) && (
                <p className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs text-accent">
                  {c.time && <span>{c.time}</span>}
                  {c.cat && <span className="tag">{c.cat}</span>}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>

      {pages > 1 && (
        <nav aria-label="Halaman sertifikat" className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <button type="button" onClick={() => goTo(page - 1)} disabled={page === 1} aria-label="Halaman sebelumnya" className="box grid h-10 w-10 place-items-center transition hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-inherit">
            <ChevronLeft size={16} />
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => goTo(n)}
              aria-label={`Halaman ${n}`}
              aria-current={n === page ? "page" : undefined}
              className={`grid h-10 min-w-10 place-items-center rounded-xl border px-3 font-mono text-sm transition ${n === page ? "border-accent bg-accent font-bold text-on" : "border-line hover:border-accent hover:text-accent"}`}
            >
              {n}
            </button>
          ))}
          <button type="button" onClick={() => goTo(page + 1)} disabled={page === pages} aria-label="Halaman berikutnya" className="box grid h-10 w-10 place-items-center transition hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-inherit">
            <ChevronRight size={16} />
          </button>
        </nav>
      )}

      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.title} className="fixed inset-0 z-[100] flex flex-col bg-black/90 p-4 backdrop-blur-sm" onClick={() => setOpen(null)}>
          <div className="flex items-center justify-between gap-4 pb-3 text-white" onClick={(e) => e.stopPropagation()}>
            <div className="min-w-0">
              <p className="truncate font-semibold">{current.title}</p>
              <p className="truncate font-mono text-xs text-white/60">{(open ?? 0) + 1} / {list.length}{current.text ? ` · ${current.text}` : ""}{current.time ? ` · ${current.time}` : ""}</p>
            </div>
            <button type="button" onClick={() => setOpen(null)} aria-label="Tutup" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/20 hover:bg-white/10"><X size={18} /></button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} alt={current.title} onClick={(e) => e.stopPropagation()} className="max-h-full max-w-full rounded-lg bg-white object-contain" />
            {list.length > 1 && (
              <>
                <button type="button" onClick={(e) => { e.stopPropagation(); move(-1); }} aria-label="Sebelumnya" className="absolute left-0 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-white/10"><ChevronLeft /></button>
                <button type="button" onClick={(e) => { e.stopPropagation(); move(1); }} aria-label="Berikutnya" className="absolute right-0 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-white/10"><ChevronRight /></button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
