import { readdirSync } from "node:fs";
import path from "node:path";
import { CERT_INFO } from "@/riwayat";
import CertificateGallery, { type Cert } from "./CertificateGallery";

const EXT = /\.(jpe?g|png|webp|gif|avif)$/i;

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
      const info = CERT_INFO[key] ?? {};
      const autoTitle = key.replace(/^\d+[-_.\s]*/, "").replace(/[-_]+/g, " ").trim() || key;
      return { src: `/sertifikat/${encodeURIComponent(file)}`, title: info.title ?? autoTitle, text: info.text, time: info.time, cat: info.cat };
    });
}

export default function Certificates() {
  return <CertificateGallery items={load()} />;
}
