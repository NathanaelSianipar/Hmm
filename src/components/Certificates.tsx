import { readdirSync } from "node:fs";
import path from "node:path";
import { CERT_INFO, type CertInfo } from "@/riwayat";
import CertificateGallery, { type Cert } from "./CertificateGallery";

const EXT = /\.(jpe?g|png|webp|gif|avif)$/i;

// Pencocokan longgar: abaikan huruf besar/kecil, spasi, dan tanda baca.
const norm = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, "");
const LOOKUP = new Map<string, CertInfo>();
const KEY_OF = new Map<CertInfo, string>();
for (const [key, info] of Object.entries(CERT_INFO)) {
  LOOKUP.set(norm(key), info);
  KEY_OF.set(info, key);
  if (info.title && !LOOKUP.has(norm(info.title))) LOOKUP.set(norm(info.title), info);
}

// Dibaca saat build/server, jadi foto baru di public/sertifikat otomatis ikut tampil.
function load(): Cert[] {
  let files: string[] = [];
  try {
    files = readdirSync(path.join(process.cwd(), "public", "sertifikat")).filter((f) => EXT.test(f));
  } catch {}
  return files
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => {
      const key = file.replace(EXT, "");
      const autoTitle0 = key.replace(/^\d+[-_.\s]*/, "");
      // Cari berdasarkan nama file persis, lalu nama file tanpa angka urutan, lalu judul.
      const info = CERT_INFO[key] ?? LOOKUP.get(norm(key)) ?? LOOKUP.get(norm(autoTitle0)) ?? {};
      const autoTitle = key.replace(/^\d+[-_.\s]*/, "").replace(/[-_]+/g, " ").trim() || key;
      return { id: KEY_OF.get(info), src: `/sertifikat/${encodeURIComponent(file)}`, title: info.title ?? autoTitle, text: info.text, time: info.time, cat: info.cat, desc: info.desc };
    });
}

export default function Certificates() {
  return <CertificateGallery items={load()} />;
}
