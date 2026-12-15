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
//   "flutter-dicoding": { title: "Belajar Membuat Aplikasi Flutter", text: "Dicoding Indonesia", time: "2025", cat: "Mobile", desc: "Penjelasan singkat tentang sertifikat ini; tampil di bawah gambar saat sertifikat diklik." },
// Kalau tidak diisi, judul diambil dari nama file ("flutter-dicoding" jadi "Flutter Dicoding").
// Awali nama file dengan angka (01-, 02-, ...) kalau ingin mengatur urutan.
export type CertInfo = { title?: string; text?: string; time?: string; cat?: string; desc?: string };
export const CERT_INFO: Record<string, CertInfo> = {
  "AWS Academy Graduate - Cloud Developing - Training Badge": { title: "AWS Academy Graduate - Cloud Developing - Training Badge", text: "AWS Academy", time: "14 Okt 2026", cat: "Cloud", desc: "Training Badge dari AWS Academy atas penyelesaian kursus Cloud Developing dengan total 40 jam belajar. Badge digital dapat diverifikasi melalui Credly." },
  "AWS Academy Graduate - Cloud Foundations - Training Badge": { title: "AWS Academy Graduate - Cloud Foundations - Training Badge", text: "AWS Academy", time: "13 Okt 2026", cat: "Cloud", desc: "Training Badge dari AWS Academy atas penyelesaian kursus Cloud Foundations dengan total 20 jam belajar. Badge digital dapat diverifikasi melalui Credly." },
  "AWS Academy Graduate - Generative AI Foundations - Training Badge": { title: "AWS Academy Graduate - Generative AI Foundations - Training Badge", text: "AWS Academy", time: "12 Okt 2026", cat: "AI", desc: "Training Badge dari AWS Academy atas penyelesaian kursus Generative AI Foundations dengan total 12 jam belajar. Badge digital dapat diverifikasi melalui Credly." },
  "Introduction to Modern AI": { title: "Introduction to Modern AI", text: "Cisco Networking Academy", time: "15 Okt 2026", cat: "AI", desc: "Sertifikat kelulusan tingkat mahasiswa dari Cisco Networking Academy. Materinya mencakup konsep dasar AI dan machine learning, deteksi objek dan segmentasi gambar, terjemahan mesin, cara kerja large language model beserta teknik prompting, hingga penggunaan chatbot." },
  "Innovating with Google Cloud AI": { title: "Innovating with Google Cloud AI", text: "Google Cloud x Simplilearn SkillUP", time: "24 Nov 2026", cat: "AI", desc: "Declaration of Completion untuk kursus online Innovating with Google Cloud AI dari Simplilearn SkillUP, dengan dukungan Google Cloud. Kode sertifikat: 11073183." },
  "JavaScript for Beginners": { title: "JavaScript for Beginners", text: "Simplilearn SkillUP", time: "25 Nov 2026", cat: "Web", desc: "Sertifikat penyelesaian kursus online JavaScript for Beginners, yaitu pengenalan dasar bahasa JavaScript untuk pengembangan web. Kode sertifikat: 11077281." },
  "ChatGPT SuperFest 2025 – Prompt Master": { title: "ChatGPT SuperFest 2025 – Prompt Master", text: "Jago GPT", time: "1 Nov 2025", cat: "AI", desc: "Sertifikat partisipasi dengan predikat Prompt Master pada acara ChatGPT SuperFest 2025 yang diselenggarakan Jago GPT, sebagai apresiasi atas keterlibatan dalam menjelajahi pengembangan dan inovasi AI." },
  "Introduction to Prompt Engineering with GitHub Copilot": { title: "Introduction to Prompt Engineering with GitHub Copilot", text: "Microsoft x Simplilearn SkillUP", time: "25 Nov 2026", cat: "AI", desc: "Declaration of Completion untuk kursus pengantar prompt engineering dengan GitHub Copilot, dengan dukungan Microsoft. Kode sertifikat: 11078473." },
  "Guest Speaker – Youth Empowerment Webinar": { title: "Guest Speaker – Youth Empowerment Webinar", text: "Bangun Asa x Akademi Kepolisian", time: "22 Okt 2021", cat: "Lainnya", desc: "Sertifikat penghargaan atas partisipasi sebagai pembicara dalam webinar \"Anak Muda Ikut Ambil Peran\" yang diselenggarakan Bangun Asa bersama Akademi Kepolisian melalui Zoom Meeting." },
  "ReactJS for Beginners": { title: "ReactJS for Beginners", text: "Simplilearn SkillUP", time: "26 Nov 2026", cat: "Web", desc: "Sertifikat penyelesaian kursus online ReactJS for Beginners, yaitu pengenalan dasar library React untuk membangun antarmuka web. Kode sertifikat: 11082347." },
  "Python for Beginners": { title: "Python for Beginners", text: "Simplilearn SkillUP", time: "26 Nov 2026", cat: "Python", desc: "Sertifikat penyelesaian kursus online Python for Beginners, yaitu pengenalan dasar pemrograman Python. Kode sertifikat: 11082100." },
  "Getting Python Interview Ready": { title: "Getting Python Interview Ready", text: "Simplilearn SkillUP", time: "26 Nov 2026", cat: "Python", desc: "Sertifikat penyelesaian kursus online Getting Python Interview Ready, yaitu persiapan menghadapi wawancara teknis Python. Kode sertifikat: 11083554." },
  "Introduction to Flutter Course": { title: "Introduction to Flutter Course", text: "Simplilearn SkillUP", time: "26 Nov 2026", cat: "Mobile & IoT", desc: "Sertifikat penyelesaian kursus online Introduction to Flutter, yaitu pengenalan pengembangan aplikasi mobile dengan Flutter. Kode sertifikat: 11083596." },
  "Introduction to IoT": { title: "Introduction to IoT", text: "Simplilearn SkillUP", time: "27 Nov 2026", cat: "Mobile & IoT", desc: "Sertifikat penyelesaian kursus online Introduction to IoT, yaitu pengenalan konsep Internet of Things. Kode sertifikat: 11086520." },
  "Python Django 101": { title: "Python Django 101", text: "Simplilearn SkillUP", time: "27 Nov 2026", cat: "Python", desc: "Sertifikat penyelesaian kursus online Python Django 101, yaitu pengenalan framework Django untuk pengembangan web dengan Python. Kode sertifikat: 11086385." },
  "Python Essentials 1": { title: "Python Essentials 1", text: "Cisco Networking Academy x OpenEDG Python Institute", time: "27 Nov 2026", cat: "Python", desc: "Statement of Achievement tingkat mahasiswa. Materinya mencakup merancang, menulis, menguji, dan memperbaiki program Python 3 sederhana, berpikir algoritmik, serta memakai sintaks dan Python Standard Library. Menjadi bekal untuk melanjutkan ke Python Essentials 2 dan kualifikasi PCEP." },
  "AI for Oceans – Hour of Code": { title: "AI for Oceans – Hour of Code", text: "Code.org", cat: "AI", desc: "Sertifikat penyelesaian Hour of Code bertema AI for Oceans dari Code.org, yang menunjukkan pemahaman konsep dasar ilmu komputer dan pengenalan AI." },
  "Artificial Intelligence & Christian Faith (Kecerdasan Buatan & Iman Kristen)": { title: "Artificial Intelligence & Christian Faith (Kecerdasan Buatan & Iman Kristen)", text: "Institut Teknologi Del", cat: "AI", desc: "Sertifikat peserta seminar \"Artificial Intelligence & Christian Faith (Kecerdasan Buatan & Iman Kristen)\" yang diselenggarakan Institut Teknologi Del. Tambahkan tanggal dan rincian acara di sini." },
  "Official Member – IMPHNEN 2026": { title: "Official Member – IMPHNEN 2026", text: "IMPHNEN", cat: "Lainnya", desc: "Sertifikat anggota resmi komunitas IMPHNEN. Tambahkan tanggal dan peran Anda di komunitas di sini." },
};
