"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useI18n, type Dict } from "@/i18n";

export default function Reveal({ id, titleKey, children }: { id: string; titleKey: keyof Dict["sections"]; children: ReactNode }) {
  const { t } = useI18n();
  return (
    <motion.section id={id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.5 }} className="scroll-mt-28 border-t border-line py-20">
      <h2 className="mb-8 text-3xl font-bold tracking-tight">{t.sections[titleKey]}</h2>
      {children}
    </motion.section>
  );
}