"use client";

import { useState } from "react";
import Image from "next/image";
import { FOTO_PROYEK } from "@/foto";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/config";
import { SocialIcon } from "./Icons";
import { useI18n } from "@/i18n";

export default function Projects() {
  const { t } = useI18n();
  const [filter, setFilter] = useState("Semua");
  const list = PROJECTS.filter((p) => filter === "Semua" || p.cats.includes(filter));
  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        {["Semua", "Web", "Database", "IoT"].map((f) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={filter === f ? "btn" : "box px-4 py-2 text-sm"}>{f === "Semua" ? t.common.all : f}</button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {list.map((p, i) => (
          <motion.article layout key={p.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`box flex flex-col overflow-hidden ${i === 0 ? "md:col-span-2" : ""}`}>
            {FOTO_PROYEK[PROJECTS.indexOf(p)] ? (
              <Image src={FOTO_PROYEK[PROJECTS.indexOf(p)]} alt={p.title} width={1200} height={600} unoptimized className="h-56 w-full border-b border-line object-cover" />
            ) : (
              <div className="grid h-44 place-items-center border-b border-line bg-[radial-gradient(var(--line)_1px,transparent_1px)] bg-[size:16px_16px] font-mono text-lg text-accent">{p.art}</div>
            )}
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{t.projects.descs[PROJECTS.indexOf(p)] ?? p.desc}</p>
              <div className="my-4 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
              <div className="mt-auto flex gap-2">
                <a href={p.github} className="box flex items-center gap-2 px-4 py-2 text-sm"><SocialIcon name="github" size={15} />{t.projects.github}</a>
                <a href={p.demo} className="btn">{t.projects.liveDemo}<ArrowUpRight size={15} /></a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </>
  );
}
