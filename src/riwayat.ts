// Lengkapi bagian bertanda [ ].
export type Item = { time: string; title: string; text: string };

export const EDUCATION: Item[] = [
  { time: "[Tahun masuk] – sekarang", title: "[Nama kampus]", text: "Software Engineering / Informatika" },
  { time: "[Tahun masuk] – [Tahun lulus]", title: "[Nama SMA]", text: "[Jurusan]" },
];

export const EXPERIENCE: Item[] = [
  { time: "[Tahun]", title: "Proyek kolaborasi tim", text: "[Nama proyek, peranmu, dan hasilnya]" },
];

export const CERTIFICATES: Item[] = [
  { time: "[Tahun]", title: "Sertifikasi Flutter", text: "[Nama penerbit]" },
  { time: "[Tahun]", title: "Sertifikasi IoT", text: "[Nama penerbit]" },
];
