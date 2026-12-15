import { Download } from "lucide-react";
import { PROFILE } from "@/config";
import AboutPhoto from "./AboutPhoto";
import { BIODATA } from "@/data";

export default function About() {
  return (
    <div className="grid items-start gap-10 md:grid-cols-[280px_1fr]">
      <AboutPhoto />
      <div>
        <h3 className="text-2xl font-bold">Halo, saya Nathanael</h3>
        <div className="mt-4 space-y-3 text-muted">
          <p>Saya mahasiswa Institut Teknologi Del dengan prodi Teknologi Informasi yang mempelajari cara membangun perangkat lunak, mulai dari memahami kebutuhan, merancang basis data, sampai implementasi.</p>
          <p>Saat memecahkan masalah, saya membaginya menjadi bagian kecil, memodelkan datanya, lalu menguji solusi secara bertahap.</p>
          <p>Minat saya ada di titik temu web, data, mobile, dan perangkat fisik: dari aplikasi Laravel sampai sensor ESP32 yang mengirim data menjadi informasi berguna.</p>
        </div>
        <dl className="box mt-6 grid gap-x-8 p-5 sm:grid-cols-2">
          {BIODATA.map(([k, v]) => (
            <div key={k} className="border-b border-line py-3">
              <dt className="text-xs text-muted">{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <a href={PROFILE.cv} download className="btn mt-6"><Download size={15} />Unduh CV</a>
      </div>
    </div>
  );
}