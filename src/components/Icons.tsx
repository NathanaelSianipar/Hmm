"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { SOCIAL_LINKS } from "@/config";
import { useI18n } from "@/i18n";

export type SocialKey = keyof typeof SOCIAL_LINKS;
export const SOCIAL_KEYS = Object.keys(SOCIAL_LINKS) as SocialKey[];

const PATHS = {
  github: "M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21",
  linkedin: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  instagram: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.500-1.500h.01",
  tiktok: "M9 12a4 4 0 1 0 4 4V2c.5 2.500 2.500 4.500 6 5",
};

export function SocialIcon({ name, size = 18 }: { name: SocialKey; size?: number }) {
  if (name === "email") return <Mail size={size} aria-hidden />;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={PATHS[name]} />
    </svg>
  );
}

function SocialLink({ k, expand }: { k: SocialKey; expand: boolean }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const touch = useRef(false);
  const s = SOCIAL_LINKS[k];
  return (
    <a
      href={s.url}
      target={k === "email" ? undefined : "_blank"}
      rel="noreferrer"
      aria-label={`${s.label}: ${s.handle}`}
      draggable={false}
      // Kursor: muncul saat diarahkan. Layar sentuh: muncul selama ikon ditahan.
      onPointerEnter={(e) => { if (e.pointerType !== "touch") setOpen(true); }}
      onPointerLeave={() => setOpen(false)}
      onPointerDown={(e) => { touch.current = e.pointerType === "touch"; if (touch.current) setOpen(true); }}
      onPointerUp={() => { if (touch.current) setOpen(false); }}
      onPointerCancel={() => setOpen(false)}
      onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setOpen(true); }}
      onBlur={() => setOpen(false)}
      onContextMenu={(e) => { if (touch.current) e.preventDefault(); }}
      className="box relative flex h-11 w-11 select-none items-center justify-center transition-colors hover:text-accent focus-visible:text-accent [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
    >
      <SocialIcon name={k} />
      {expand && (
        // Tooltip melayang (absolute) agar tidak menggeser ikon lain saat muncul.
        <motion.span
          aria-hidden
          initial={false}
          animate={{ opacity: open ? 1 : 0, y: open ? 0 : 4 }}
          transition={{ duration: 0.15 }}
          className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-line bg-card px-3 py-1.5 text-xs font-medium text-accent shadow-lg"
        >
          {k === "email" ? t.common.sendEmail : s.handle}
        </motion.span>
      )}
    </a>
  );
}

// expand: username muncul sebagai tooltip di atas ikon saat di-hover atau ditahan (tanpa menggeser ikon lain).
export function SocialRow({ expand = true }: { expand?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {SOCIAL_KEYS.map((k) => <SocialLink key={k} k={k} expand={expand} />)}
    </div>
  );
}
