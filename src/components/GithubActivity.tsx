"use client";

import { useEffect, useState } from "react";

const USER = "NathanaelSianipar";
const API = "https://api.github.com";
const SHADE = [0.1, 0.35, 0.55, 0.75, 1];
const COLORS = ["#f97316", "#ef4444", "#3b82f6", "#8b5cf6", "#14b8a6", "#eab308"];

// Repo yang tidak ingin ikut dihitung (misalnya template bawaan). Isi dengan nama repo.
const EXCLUDE_REPOS: string[] = [];
// Proyek Flutter otomatis membuat folder platform (C++, Swift, Kotlin, dll.) yang bukan kode tulisanmu.
const FLUTTER_NOISE = ["C++", "C", "CMake", "Swift", "Kotlin", "Objective-C", "Ruby", "Shell", "Java"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

type Day = { date: string; count: number; level: number };
type Repo = { name: string; language: string | null; stargazers_count: number; fork: boolean };
type Count = { total_count: number };

// Disimpan 1 jam di browser agar tidak cepat kena batas API GitHub.
async function get<T>(url: string): Promise<T> {
  try {
    const hit = JSON.parse(localStorage.getItem(url) ?? "null");
    if (hit && Date.now() - hit.t < 3600000) return hit.d as T;
  } catch {}
  const res = await fetch(url);
  if (!res.ok) throw new Error(String(res.status));
  const d = (await res.json()) as T;
  try { localStorage.setItem(url, JSON.stringify({ t: Date.now(), d })); } catch {}
  return d;
}

function summarize(all: Day[]) {
  const today = new Date().toLocaleDateString("en-CA");
  const days = all.filter((d) => d.date <= today).sort((a, b) => a.date.localeCompare(b.date));
  let longest = 0, run = 0, total = 0;
  for (const d of days) {
    run = d.count ? run + 1 : 0;
    longest = Math.max(longest, run);
    total += d.count;
  }
  // Hari ini yang masih kosong tidak memutus streak.
  let i = days.length - 1;
  if (i >= 0 && !days[i].count) i--;
  let current = 0;
  while (i >= 0 && days[i].count) { current++; i--; }

  const year = today.slice(0, 4);
  const thisYear = days.filter((d) => d.date.startsWith(year));
  const pad = thisYear.length ? new Date(`${thisYear[0].date}T00:00`).getDay() : 0;
  const cells: (Day | null)[] = [...Array<null>(pad).fill(null), ...thisYear];
  const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, w) => cells.slice(w * 7, w * 7 + 7));
  const yearTotal = thisYear.reduce((a, d) => a + d.count, 0);
  return { total, longest, current, year, yearTotal, weeks };
}

export default function GithubActivity() {
  const [cal, setCal] = useState<ReturnType<typeof summarize> | null>(null);
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [bytes, setBytes] = useState<Record<string, number> | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const fail = () => setFailed(true);
    get<{ contributions: Day[] }>(`https://github-contributions-api.jogruber.de/v4/${USER}?y=all`)
      .then((d) => setCal(summarize(d.contributions)))
      .catch(fail);
    get<Repo[]>(`${API}/users/${USER}/repos?per_page=100`)
      .then(async (list) => {
        setRepos(list);
        // Hitung berdasarkan jumlah kode (byte) per bahasa, sama seperti data bahasa asli GitHub.
        const mine = list.filter((r) => !r.fork && !EXCLUDE_REPOS.includes(r.name)).slice(0, 30);
        const results = await Promise.allSettled(mine.map((r) => get<Record<string, number>>(`${API}/repos/${USER}/${r.name}/languages`)));
        const total: Record<string, number> = {};
        results.forEach((res) => {
          if (res.status !== "fulfilled") return;
          const isFlutter = "Dart" in res.value;
          for (const [lang, n] of Object.entries(res.value)) {
            if (isFlutter && FLUTTER_NOISE.includes(lang)) continue;
            total[lang] = (total[lang] ?? 0) + n;
          }
        });
        setBytes(total);
      })
      .catch(fail);
    [["Total commit", `commits?q=author:${USER}`], ["Total pull request", `issues?q=author:${USER}+type:pr`], ["Total issue", `issues?q=author:${USER}+type:issue`]].forEach(([key, q]) => {
      get<Count>(`${API}/search/${q}&per_page=1`)
        .then((r) => setCounts((c) => ({ ...c, [key]: r.total_count })))
        .catch(fail);
    });
  }, []);

  const own = repos?.filter((r) => !r.fork) ?? [];
  // Cadangan bila data byte gagal dimuat: hitung dari bahasa utama tiap repo.
  const fallback: Record<string, number> = {};
  own.forEach((r) => { if (r.language) fallback[r.language] = (fallback[r.language] ?? 0) + 1; });
  const tally = bytes && Object.keys(bytes).length ? bytes : fallback;
  const sum = Object.values(tally).reduce((a, b) => a + b, 0);
  const langs = Object.entries(tally).sort((a, b) => b[1] - a[1]).slice(0, 6);

  const stats: [string, number | undefined][] = [
    ["Total bintang", repos ? own.reduce((a, r) => a + r.stargazers_count, 0) : undefined],
    ["Total commit", counts["Total commit"]],
    ["Total pull request", counts["Total pull request"]],
    ["Total issue", counts["Total issue"]],
    ["Repositori publik", repos ? own.length : undefined],
  ];

  return (
    <div className="space-y-4">
      {failed && <p className="text-sm text-muted">Sebagian data GitHub gagal dimuat. Coba lagi beberapa saat.</p>}

      <div className="box p-5">
        <div className="overflow-x-auto pb-2">
          <div className="flex w-max gap-[3px]">
            {cal?.weeks.map((week, w) => {
              const first = week.find((d) => d?.date.endsWith("-01"));
              return (
                <div key={w} className="flex w-3.5 flex-col gap-[3px]">
                  <span className="h-5 text-xs">{first ? MONTHS[Number(first.date.slice(5, 7)) - 1] : ""}</span>
                  {week.map((d, i) =>
                    d ? <span key={d.date} title={`${d.date}: ${d.count} kontribusi`} className="h-3.5 w-3.5 rounded-sm bg-accent" style={{ opacity: SHADE[d.level] }} />
                      : <span key={i} className="h-3.5 w-3.5" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
          <p>{cal ? `${cal.yearTotal} kontribusi di ${cal.year}` : "Memuat kontribusi..."}</p>
          <p className="flex items-center gap-1">Sedikit{SHADE.map((o) => <span key={o} className="h-3.5 w-3.5 rounded-sm bg-accent" style={{ opacity: o }} />)}Banyak</p>
        </div>
        {cal && <p className="mx-auto mt-4 w-max rounded-xl border border-line px-5 py-3 text-sm font-semibold text-accent">Total keseluruhan: {cal.total} kontribusi</p>}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="box p-6">
          <h3 className="mb-3 text-lg font-bold text-accent">Statistik GitHub</h3>
          {stats.map(([label, value]) => (
            <p key={label} className="flex justify-between py-1 text-sm"><span>{label}</span><span className="font-bold">{value ?? "–"}</span></p>
          ))}
        </div>
        <div className="box p-6">
          <h3 className="mb-4 text-lg font-bold text-accent">Bahasa paling sering dipakai</h3>
          <div className="flex h-2.5 overflow-hidden rounded-full bg-line">
            {langs.map(([name, n], i) => <span key={name} style={{ width: `${(n / sum) * 100}%`, background: COLORS[i] }} />)}
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-xs">
            {langs.map(([name, n], i) => (
              <li key={name} className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[i] }} />{name} {Math.round((n / sum) * 100)}%</li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">Berdasarkan jumlah kode di repositori publik (tanpa file bawaan Flutter).</p>
        </div>
      </div>

      <div className="box grid grid-cols-3 items-center divide-x divide-line py-8 text-center">
        <div><p className="text-3xl font-bold text-accent">{cal?.total ?? "–"}</p><p className="text-sm">Total kontribusi</p></div>
        <div><p className="mx-auto grid h-20 w-20 place-items-center rounded-full border-4 border-accent text-2xl font-bold">{cal?.current ?? "–"}</p><p className="mt-2 text-sm font-semibold text-accent">Streak saat ini</p></div>
        <div><p className="text-3xl font-bold text-accent">{cal?.longest ?? "–"}</p><p className="text-sm">Streak terpanjang</p></div>
      </div>
      <a href={`https://github.com/${USER}`} target="_blank" rel="noreferrer" className="btn">Lihat profil @{USER}</a>
    </div>
  );
}
