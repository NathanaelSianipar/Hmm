"use client";

import { PROFILE } from "@/config";
import { useI18n } from "@/i18n";
import InteractiveNametag from "./InteractiveNametag";
import { SocialRow } from "./Icons";

export default function Hero() {
  const { t } = useI18n();
  return (
    <section className="relative z-30 grid items-center gap-12 py-16 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">{PROFILE.name}</h1>
        <p className="mt-4 font-mono text-sm text-accent">{t.hero.role}</p>
        <p className="mt-5 max-w-xl text-muted">{t.hero.intro}</p>
        <div className="my-6 flex gap-3">
          <a href="#proyek" className="btn">{t.hero.viewProjects}</a>
          <a href="#kontak" className="box px-4 py-2 text-sm">{t.hero.contactMe}</a>
        </div>
        <SocialRow />
      </div>
      <InteractiveNametag />
    </section>
  );
}
