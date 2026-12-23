"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { fill, useI18n } from "@/i18n";

// Ganti isi [ ] dan arahkan "logo" ke file di folder public.
const SCHOOLS = [
  { logo: "/logo-kampus.svg", name: "Institut Teknologi Del" },
  { logo: "/logo-sma.svg", name: "SMA Negeri 2 Kota Jambi" },
];

export default function Education() {
  const { t } = useI18n();
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {SCHOOLS.map((s, i) => (
        <article key={s.logo} className="box flex items-center gap-5 p-5 shadow-lg transition hover:-translate-y-1 hover:border-accent">
          <Image src={s.logo} alt={fill(t.education.logoAlt, { name: s.name })} width={110} height={110} unoptimized className="h-28 w-28 shrink-0 object-contain" />
          <div>
            <h3 className="text-xl font-bold text-accent">{s.name}</h3>
            <p className="text-sm text-muted">{t.education.majors[i]}</p>
            <p className="mt-3 text-sm font-bold">{t.education.periods[i]}</p>
            <p className="mt-2 flex items-start gap-1.5 text-xs text-muted">
              <MapPin size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{t.education.addresses[i]}</span>
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}