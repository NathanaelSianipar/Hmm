// Ganti semua data pribadimu di file ini.
export const SOCIAL_LINKS = {
    github: { label: "GitHub", handle: "@NathanaelSianipar", url: "https://github.com/NathanaelSianipar", note: "Lihat repositori & kode proyek" },
    linkedin: { label: "LinkedIn", handle: "Nathanael Septian Sianipar", url: "https://www.linkedin.com/in/nathanael-sianipar-345759342/", note: "Terhubung secara profesional" },
    instagram: { label: "Instagram", handle: "@natanael_septiaan", url: "https://www.instagram.com/natanael_septiaan/", note: "Aktivitas & keseharian" },
    tiktok: { label: "TikTok", handle: "@natanaelseptian", url: "https://www.tiktok.com/@natanaelseptian", note: "Konten singkat & teknologi" },
    email: { label: "Email", handle: "natanaelseptians@gmail.com", url: "mailto:natanaelseptians@gmail.com", note: "Kirim pesan langsung" },
} as const;

export const PROFILE = {
    name: "Nathanael Septian Sianipar",

    initials: "NS",
    role: "Mahasiswa Teknologi Informasi | Full-Stack Web Developer, Database & IoT Enthusiast",
    id: "42325036",
    photo: "/foto.svg", // ganti dengan /foto.jpg di folder public
    cv: "/cv.pdf", // letakkan CV di public/cv.pdf
};

// Foto untuk bagian "Tentang saya". Taruh di folder public (rasio 4:5 paling pas).
export const ABOUT_PHOTO = "/tentang-2.jpeg";

// Playlist musik. Cara mengisi:
// 1) Taruh file lagu (mp3/m4a/ogg) di folder public/music
// 2) Tambahkan satu baris baru di daftar di bawah, contoh:
//    { title: "Judul Lagu", artist: "Nama Artis", src: "/music/nama-file.mp3" },
// Pengunjung (dan kamu) juga bisa menambah lagu langsung dari pemutar lewat tombol "+",
// tapi lagu yang ditambah lewat tombol itu hanya bertahan selama halaman terbuka.
export type Track = { title: string; artist: string; src: string };
export const MUSIC_PLAYLIST: Track[] = [
    { title: "September", artist: "Sparky Deathcap", src: "/music/september.mp3" },
    { title: "Kamu Tak Sendiri", artist: "Jemimah Cita", src: "/music/Jemimah Cita - Kamu Tak Sendiri.mp3" },
    { title: "Lesung Pipi", artist: "Raim Laode", src: "/music/Raim Laode - Lesung Pipi.mp3" },
    { title: "Blinding Lights", artist: "The Weeknd", src: "/music/The Weeknd - Blinding Lights.mp3" },
];

export const SKILLS: Record<string, string[]> = {
    "Web Development": ["Laravel", "PHP", "Bootstrap", "AdminLTE", "HTML/CSS", "JavaScript"],
    "Database & Data": ["PostgreSQL", "PL/pgSQL", "DBeaver", "SPSS"],
    "Mobile & IoT": ["Flutter", "ESP32", "DHT11", "Sensor PIR", "OLED"],
    Tools: ["Git", "GitHub", "Figma", "VirtualBox", "Postman", "VS Code"],
};

export const PROJECTS = [
    {
        title: "Smart Room Environment & Occupancy Monitor", cats: ["IoT", "Web"], art: "27.4°C  68%  PIR:1",
        desc: "Masalah: kondisi ruangan sulit dipantau. Solusi: dashboard real-time suhu, kelembapan, dan okupansi.",
        tags: ["ESP32", "DHT11", "PIR", "Web"], github: "#", demo: "#"
    },
    {
        title: "GBI Tambunan", cats: ["Web"], art: "GBI Tambunan",
        desc: "Masalah: penyampaian informasi gereja, kegiatan, dan pelayanan masih kurang terpusat sehingga jemaat kesulitan memperoleh informasi terbaru. Solusi: membangun website sistem informasi yang memudahkan pengelolaan dan penyebaran informasi gereja secara terpusat.",
        tags: ["Laravel 12", "PHP", "AdminLTE"], github: "https://github.com/suciangelika11-cmyk/FinalProject1", demo: "https://gbitambunan.my.id/"
    },
    {
        title: "Sistem Analisis Aksara Batak", cats: ["Database"], art: "ᯀ ᯂ ᯅ ᯇ ᯉ",
        desc: "Masalah: posisi dan frekuensi karakter manuskrip sulit dihitung. Solusi: basis data dengan cursor PL/pgSQL.",
        tags: ["PostgreSQL", "PL/pgSQL", "Cursor"], github: "#", demo: "#"
    },
    {
        title: "Warung Muslim Immanuel", cats: ["web"], art: "Warung Muslim Immanuel",
        desc: "Masalah: transaksi dan rekap penjualan warung masih dicatat manual. Solusi: web manajemen menu dan kasir berbasis Laravel.",
        tags: ["Laravel 12", "PostgreSQL", "AdminLTE"], github: "#", demo: "#"
    },
];

export const TIMELINE = [
    { time: "2025 – sekarang", title: "DIII Information Technology", text: "Institut Teknologi Del. Fokus pada web, basis data, dan IoT." },
    { time: "[Tahun]", title: "Proyek kolaborasi tim", text: "[Nama proyek, peranmu, dan hasilnya]." },
    { time: "[Tahun]", title: "Sertifikasi Flutter", text: "[Nama penerbit sertifikat]." },
    { time: "[Tahun]", title: "Sertifikasi IoT", text: "[Nama penerbit sertifikat]." },
];