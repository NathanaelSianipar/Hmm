import Image from "next/image";

// Ganti isi [ ] dan arahkan "logo" ke file di folder public.
const SCHOOLS = [
  { logo: "/logo-kampus.svg", name: "Institut Teknologi Del", major: "DIII in Information Technology", period: "2025 – sekarang | Aktif" },
  { logo: "/logo-sma.svg", name: "SMA Negeri 2 Kota Jambi", major: "Saintek", period: "2022 – 2025 | Lulus" },
];

export default function Education() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {SCHOOLS.map((s) => (
        <article key={s.logo} className="box flex items-center gap-5 p-5 shadow-lg transition hover:-translate-y-1 hover:border-accent">
          <Image src={s.logo} alt={`Logo ${s.name}`} width={110} height={110} unoptimized className="h-28 w-28 shrink-0 object-contain" />
          <div>
            <h3 className="text-xl font-bold text-accent">{s.name}</h3>
            <p className="text-sm text-muted">{s.major}</p>
            <p className="mt-3 text-sm font-bold">{s.period}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
