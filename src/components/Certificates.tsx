import Image from "next/image";
import { CERTIFICATES } from "@/riwayat";
import { FOTO_SERTIFIKAT } from "@/foto";

export default function Certificates() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {CERTIFICATES.map((c, i) => (
        <article key={c.title} className="box overflow-hidden transition hover:-translate-y-1 hover:border-accent">
          {FOTO_SERTIFIKAT[i] ? (
            <a href={FOTO_SERTIFIKAT[i]} target="_blank" rel="noreferrer">
              <Image src={FOTO_SERTIFIKAT[i]} alt={c.title} width={600} height={420} unoptimized className="aspect-[10/7] w-full border-b border-line object-contain" />
            </a>
          ) : (
            <div className="grid aspect-[10/7] place-items-center border-b border-line text-sm text-muted">Foto sertifikat</div>
          )}
          <div className="p-5">
            <h3 className="font-semibold">{c.title}</h3>
            <p className="mt-1 text-sm text-muted">{c.text}</p>
            <p className="mt-3 font-mono text-xs text-accent">{c.time}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
