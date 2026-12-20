"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Building2, CalendarDays, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { CERT_DESC } from "@/certI18n";
import { fill, localizeDate, useI18n } from "@/i18n";

export type Cert = { id?: string; src: string; title: string; text?: string; time?: string; cat?: string; desc?: string };

const PER_PAGE = 12; // jumlah sertifikat per halaman; sisanya pindah ke halaman berikutnya

export default function CertificateGallery({ items: rawItems }: { items: Cert[] }) {
  const { t, lang } = useI18n();
  // Deskripsi dan tanggal mengikuti bahasa pilihan; kategori tetap memakai nilai aslinya untuk filter.
  const items = useMemo(
    () => rawItems.map((c) => ({ ...c, desc: (lang !== "id" && c.id ? CERT_DESC[c.id]?.[lang] : undefined) ?? c.desc, time: localizeDate(c.time, lang) })),
    [rawItems, lang],
  );
  const catLabel = (c: string) => (c === "Semua" ? t.common.all : c === "Lainnya" ? t.common.other : c);
  const [cat, setCat] = useState("Semua");
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const cats = useMemo(() => ["Semua", ...Array.from(new Set(items.map((i) => i.cat).filter(Boolean) as string[]))], [items]);
  const counts = useMemo(() => {
    const m = new Map<string, number>([["Semua", items.length]]);
    for (const i of items) if (i.cat) m.set(i.cat, (m.get(i.cat) ?? 0) + 1);
    return m;
  }, [items]);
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
        <p>{t.certs.emptyTitle}</p>
        <p className="mt-1 font-mono text-xs">{t.certs.emptyPre} <span className="text-accent">public/sertifikat/</span> {t.certs.emptyPost}</p>
      </div>
    );
  }

  const current = open !== null ? list[open] : null;

  return (
    <div ref={top} className="scroll-mt-28">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          {t.certs.showing} <span className="font-semibold text-fg">{shown.length}</span> {t.certs.of} <span className="font-semibold text-fg">{list.length}</span> {t.certs.certificates}
          {pages > 1 && <span className="hidden sm:inline"> · {t.certs.pagePre} {Math.min(page, pages)} {t.certs.pageMid} {pages}</span>}
        </p>
        {cats.length > 2 && (
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden" role="group" aria-label={t.certs.filterAria}>
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={cat === c}
                onClick={() => { setCat(c); setPage(1); }}
                className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 text-sm transition ${cat === c ? "border-accent bg-accent font-semibold text-on" : "border-line text-muted hover:border-accent/60 hover:text-fg"}`}
              >
                {catLabel(c)}
                <span className={`font-mono text-xs ${cat === c ? "text-on/70" : "text-muted/70"}`}>{counts.get(c) ?? 0}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c, i) => (
          <article key={c.src} className="box group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/10">
            <button type="button" onClick={() => setOpen(start + i)} aria-label={fill(t.certs.viewDetailOf, { title: c.title })} className="relative block w-full cursor-zoom-in bg-bg p-3 text-left">
              <span className="block overflow-hidden rounded-lg border border-line bg-white">
                <Image src={c.src} alt={c.title} width={600} height={420} unoptimized loading="lazy" className="aspect-[10/7] w-full object-contain transition duration-500 group-hover:scale-[1.03]" />
              </span>
              {c.cat && <span className="absolute left-5 top-5 rounded-full border border-line bg-bg/90 px-2.5 py-0.5 text-[11px] font-semibold text-accent backdrop-blur">{catLabel(c.cat)}</span>}
              <span className="pointer-events-none absolute inset-3 grid place-items-center rounded-lg bg-black/0 opacity-0 transition duration-300 group-hover:bg-black/35 group-hover:opacity-100">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-900 shadow-lg"><Expand size={13} /> {t.certs.viewDetail}</span>
              </span>
            </button>
            <div className="flex flex-1 flex-col p-5 pt-3">
              <h3 className="line-clamp-2 min-h-[2.75rem] font-semibold leading-snug">{c.title}</h3>
              <div className="mt-3 space-y-1.5 text-sm text-muted">
                {c.text && <p className="flex items-start gap-2"><Building2 size={15} className="mt-0.5 shrink-0" aria-hidden /><span className="line-clamp-1">{c.text}</span></p>}
                {c.time && <p className="flex items-center gap-2"><CalendarDays size={15} className="shrink-0" aria-hidden />{c.time}</p>}
              </div>
            </div>
          </article>
        ))}
      </div>

      {pages > 1 && (
        <nav aria-label={t.certs.pagesAria} className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <button type="button" onClick={() => goTo(page - 1)} disabled={page === 1} aria-label={t.certs.prevPage} className="box grid h-10 w-10 place-items-center transition hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-inherit">
            <ChevronLeft size={16} />
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => goTo(n)}
              aria-label={fill(t.certs.pageN, { n })}
              aria-current={n === page ? "page" : undefined}
              className={`grid h-10 min-w-10 place-items-center rounded-xl border px-3 font-mono text-sm transition ${n === page ? "border-accent bg-accent font-bold text-on" : "border-line hover:border-accent hover:text-accent"}`}
            >
              {n}
            </button>
          ))}
          <button type="button" onClick={() => goTo(page + 1)} disabled={page === pages} aria-label={t.certs.nextPage} className="box grid h-10 w-10 place-items-center transition hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-inherit">
            <ChevronRight size={16} />
          </button>
        </nav>
      )}

      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.title} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6" onClick={() => setOpen(null)}>
          <div className="relative flex max-h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-2xl lg:flex-row" onClick={(e) => e.stopPropagation()}>
            <div className="flex shrink-0 items-center justify-center bg-bg p-3 sm:p-6 lg:min-h-0 lg:flex-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={current.src} alt={current.title} className="max-h-[38dvh] w-auto max-w-full rounded-lg bg-white object-contain shadow-lg lg:max-h-[80dvh]" />
            </div>

            <aside className="flex min-h-0 flex-1 flex-col border-t border-line lg:w-[380px] lg:flex-none lg:border-l lg:border-t-0">
              <div className="min-h-0 flex-1 overflow-y-auto p-5 pr-14 sm:p-7 sm:pr-14 lg:pr-7">
                {current.cat && <span className="tag text-accent">{catLabel(current.cat)}</span>}
                <h3 className="mt-3 text-xl font-bold leading-snug">{current.title}</h3>

                <dl className="mt-5 space-y-3 text-sm">
                  {current.text && (
                    <div className="flex items-start gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line text-muted"><Building2 size={15} /></span>
                      <div><dt className="text-xs uppercase tracking-wider text-muted">{t.certs.publisher}</dt><dd className="font-medium">{current.text}</dd></div>
                    </div>
                  )}
                  {current.time && (
                    <div className="flex items-start gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line text-muted"><CalendarDays size={15} /></span>
                      <div><dt className="text-xs uppercase tracking-wider text-muted">{t.certs.issued}</dt><dd className="font-medium">{current.time}</dd></div>
                    </div>
                  )}
                </dl>

                {current.desc && (
                  <div className="mt-6 border-t border-line pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">{t.certs.description}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{current.desc}</p>
                  </div>
                )}
              </div>

              {list.length > 1 && (
                <div className="flex items-center justify-between border-t border-line px-5 py-3 sm:px-7">
                  <button type="button" onClick={() => move(-1)} aria-label={t.certs.prev} className="grid h-9 w-9 place-items-center rounded-lg border border-line transition hover:border-accent hover:text-accent"><ChevronLeft size={16} /></button>
                  <span className="font-mono text-xs text-muted">{(open ?? 0) + 1} / {list.length}</span>
                  <button type="button" onClick={() => move(1)} aria-label={t.certs.next} className="grid h-9 w-9 place-items-center rounded-lg border border-line transition hover:border-accent hover:text-accent"><ChevronRight size={16} /></button>
                </div>
              )}
            </aside>

            <button type="button" onClick={() => setOpen(null)} aria-label={t.certs.close} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-lg border border-line bg-card/90 backdrop-blur transition hover:border-accent hover:text-accent"><X size={16} /></button>
          </div>
        </div>
      )}
    </div>
  );
}
