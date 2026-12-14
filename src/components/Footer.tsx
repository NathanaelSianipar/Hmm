import { ArrowUp } from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/config";
import { SocialRow } from "./Icons";

const LINKS = ["Tentang", "Keahlian", "Pendidikan", "Proyek", "Pengalaman", "Sertifikat", "Kontak"];

export default function Footer() {
  return (
    <footer className="mt-10 border-t-2 border-accent bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="text-xl font-bold">{PROFILE.name}</p>
          <p className="mt-2 max-w-sm text-sm text-muted">Full-Stack Web Developer dengan minat pada basis data, aplikasi mobile, dan Internet of Things.</p>
          <div className="mt-5"><SocialRow /></div>
        </div>
        <nav aria-label="Tautan cepat">
          <h3 className="mb-3 font-semibold">Tautan cepat</h3>
          <ul className="grid grid-cols-2 gap-2 text-sm text-muted">
            {LINKS.map((l) => <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-accent">{l}</a></li>)}
          </ul>
        </nav>
        <div>
          <h3 className="mb-3 font-semibold">Mari berkolaborasi</h3>
          <p className="text-sm text-muted">Terbuka untuk proyek dan kerja sama.</p>
          <a href={SOCIAL_LINKS.email.url} className="mt-2 block break-all font-mono text-sm text-accent">{SOCIAL_LINKS.email.handle}</a>
          <a href="#kontak" className="btn mt-4">Hubungi saya</a>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-sm text-muted max-md:pb-24">
          <p>© 2026 {PROFILE.name}. Hak cipta dilindungi.</p>
          <a href="#top" className="box flex items-center gap-2 px-4 py-2 hover:text-accent"><ArrowUp size={15} />Back to Top</a>
        </div>
      </div>
    </footer>
  );
}
