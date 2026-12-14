// Lengkapi bagian bertanda [ ] dengan datamu.
export const BIODATA: [string, string][] = [
  ["Nama", "Nathanael Septian Sianipar"],
  ["Status", "Mahasiswa Aktif"],
  ["Program studi", "D3 Teknologi Informasi"],
  ["Kampus", "Institut Teknologi Informasi"],
  ["Semester", "3"],
  ["Tempat, tanggal lahir", "Jambi, 22 - 09 - 2007"],
  ["Domisili", "Kota Jambi"],
  ["Bahasa", "Indonesia, English, Deutch"],
];

const I = "https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/";
const icon = (n: string) => `${I}${n}/${n}-original.svg`;

export const SKILL_GROUPS: { title: string; desc: string; items: [string, string?][] }[] = [
  { title: "Web Development", desc: "Membangun aplikasi web dari antarmuka sampai server.",
    items: [["Laravel", icon("laravel")], ["PHP", icon("php")], ["Bootstrap", icon("bootstrap")], ["AdminLTE"], ["HTML", icon("html5")], ["CSS", icon("css3")], ["JavaScript", icon("javascript")]] },
  { title: "Database & Data", desc: "Merancang, mengelola, dan menganalisis data.",
    items: [["PostgreSQL", icon("postgresql")], ["PL/pgSQL"], ["DBeaver", icon("dbeaver")], ["SPSS", icon("spss")]] },
  { title: "Mobile & IoT", desc: "Aplikasi mobile dan perangkat yang terhubung.",
    items: [["Flutter", icon("flutter")], ["ESP32"], ["DHT11"], ["PIR"], ["OLED"]] },
  { title: "Tools", desc: "Alat kerja sehari-hari.",
    items: [["Git", icon("git")], ["GitHub", icon("github")], ["Figma", icon("figma")], ["VirtualBox"]] },
];