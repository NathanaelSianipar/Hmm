"use client";

import { Download } from "lucide-react";
import { PROFILE } from "@/config";
import AboutPhoto from "./AboutPhoto";
import { useI18n } from "@/i18n";

export default function About() {
  const { t } = useI18n();
  return (
    <div className="grid items-start gap-10 md:grid-cols-[280px_1fr]">
      <AboutPhoto />
      <div>
        <h3 className="text-2xl font-bold">{t.about.hello}</h3>
        <div className="mt-4 space-y-3 text-muted">
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <p>{t.about.p3}</p>
        </div>
        <dl className="box mt-6 grid gap-x-8 p-5 sm:grid-cols-2">
          {t.about.biodata.map(([k, v]) => (
            <div key={k} className="border-b border-line py-3">
              <dt className="text-xs text-muted">{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <a href={PROFILE.cv} download className="btn mt-6"><Download size={15} />{t.about.download}</a>
      </div>
    </div>
  );
}