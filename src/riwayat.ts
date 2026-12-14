// Lengkapi bagian bertanda [ ].
export type Item = { time: string; title: string; text: string };

export const EDUCATION: Item[] = [
  { time: "[Tahun masuk] – sekarang", title: "[Nama kampus]", text: "Software Engineering / Informatika" },
  { time: "[Tahun masuk] – [Tahun lulus]", title: "[Nama SMA]", text: "[Jurusan]" },
];

export const EXPERIENCE: Item[] = [
  { time: "[Tahun]", title: "Proyek kolaborasi tim", text: "[Nama proyek, peranmu, dan hasilnya]" },
];

// SERTIFIKAT
// 1. Taruh semua foto sertifikat di folder  public/sertifikat/  (jpg, jpeg, png, webp).
// 2. Selesai. Semua foto di folder itu otomatis tampil, berapa pun jumlahnya.
//
// Opsional: beri judul, penerbit, tahun, dan kategori. Kuncinya adalah NAMA FILE tanpa ekstensi.
// Contoh, untuk file  public/sertifikat/flutter-dicoding.jpg :
//   "flutter-dicoding": { title: "Belajar Membuat Aplikasi Flutter", text: "Dicoding Indonesia", time: "2025", cat: "Mobile" },
// Kalau tidak diisi, judul diambil dari nama file ("flutter-dicoding" jadi "Flutter Dicoding").
// Awali nama file dengan angka (01-, 02-, ...) kalau ingin mengatur urutan.
export type CertInfo = { title?: string; text?: string; time?: string; cat?: string };
export const CERT_INFO: Record<string, CertInfo> = {
  // "nama-file": { title: "...", text: "...", time: "...", cat: "..." },
};
