"use client";

import { useState } from "react";

// Hapus teknologi yang belum pernah kamu pakai.
// Format: "Nama:kode-devicon". Tanpa kode, tampil sebagai singkatan.
const ROWS = [
  ["HTML:html5", "CSS:css3", "JavaScript:javascript", "TypeScript:typescript", "PHP:php", "Python:python", "Java:java", "C:c", "C++:cplusplus", "C#:csharp", "Dart:dart", "Go:go", "Kotlin:kotlin", "Laravel:laravel", "Bootstrap:bootstrap", "Tailwind CSS:tailwindcss", "React:react", "Next.js:nextjs", "Node.js:nodejs", "Flutter:flutter", "AdminLTE"],
  ["PostgreSQL:postgresql", "PL/pgSQL", "MySQL:mysql", "MariaDB:mariadb", "SQLite:sqlite", "MongoDB:mongodb", "Redis:redis", "Firebase:firebase", "DBeaver:dbeaver", "SPSS:spss", "Git:git", "GitHub:github", "Figma:figma", "VS Code:vscode", "Arduino:arduino", "ESP32", "DHT11", "PIR", "OLED", "Linux:linux", "Docker:docker", "VirtualBox"],
];

const CSS = `
.marquee{overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.track{display:flex;width:max-content;animation:run 45s linear infinite}
.marquee:hover .track,.marquee:focus-within .track,.marquee[data-paused="true"] .track{animation-play-state:paused}
@keyframes run{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.marquee{overflow-x:auto}.track{animation:none}}
`;

export default function Skills() {
  const [active, setActive] = useState("");
  return (
    <div className="space-y-2">
      <style>{CSS}</style>
      {ROWS.map((row, r) => (
        <div key={r} className="marquee" data-paused={active.startsWith(`${r}-`)}>
          <ul className="track" style={{ animationDirection: r === 0 ? "normal" : "reverse" }}>
            {[...row, ...row].map((item, i) => {
              const [name, code] = item.split(":");
              const key = `${r}-${i}`;
              return (
                <li key={key} aria-hidden={i >= row.length} className="mr-4 pb-9 pt-2">
                  <button
                    type="button"
                    aria-label={name}
                    tabIndex={i >= row.length ? -1 : 0}
                    onClick={() => setActive(active === key ? "" : key)}
                    onBlur={() => setActive("")}
                    onMouseLeave={() => setActive("")}
                    className="group relative grid h-20 w-20 cursor-pointer place-items-center rounded-2xl border border-line bg-white transition hover:-translate-y-1 hover:border-accent"
                  >
                    {code ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={`https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/${code}/${code}-original.svg`} alt="" width={44} height={44} draggable={false} />
                    ) : (
                      <span className="font-mono text-sm font-bold text-zinc-800">{name.slice(0, 5)}</span>
                    )}
                    <span className={`pointer-events-none absolute -bottom-8 z-10 whitespace-nowrap rounded-md bg-fg px-2 py-1 font-mono text-xs text-bg group-hover:opacity-100 group-focus-visible:opacity-100 ${active === key ? "opacity-100" : "opacity-0"}`}>{name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}