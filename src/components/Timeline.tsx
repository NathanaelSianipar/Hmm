"use client";

import Image from "next/image";
import { useI18n } from "@/i18n";
import { FOTO_PENGALAMAN } from "@/foto";

export default function Timeline() {
  const { t } = useI18n();
  const items = t.experience;
  return (
    <ol className="border-l border-line">
      {items.map((t, i) => (
        <li key={t.title} className="relative pb-8 pl-6">
          <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
          <p className="font-mono text-xs text-muted">{t.time}</p>
          <h3 className="font-semibold">{t.title}</h3>
          <p className="text-sm text-muted">{t.text}</p>
          {FOTO_PENGALAMAN[i] && (
            <Image src={FOTO_PENGALAMAN[i]} alt={t.title} width={640} height={360} unoptimized className="box mt-3 aspect-video w-full max-w-md object-cover" />
          )}
        </li>
      ))}
    </ol>
  );
}
