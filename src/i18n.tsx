"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "id" | "en" | "de";
export const LANGS: { code: Lang; short: string; name: string }[] = [
  { code: "id", short: "ID", name: "Bahasa Indonesia" },
  { code: "en", short: "EN", name: "English" },
  { code: "de", short: "DE", name: "Deutsch" },
];

// Teks diisi dengan {nama}. Contoh: fill("Halo {n}", { n: "Dina" })
export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));

const id = {
  meta: { title: "Nathanael Septian Sianipar | Portofolio" },
  common: {
    all: "Semua", other: "Lainnya", cv: "CV", themeToggle: "Ganti tema terang/gelap",
    changeLanguage: "Ganti bahasa", sendEmail: "Kirim email",
  },
  nav: { tentang: "Tentang", keahlian: "Keahlian", pendidikan: "Pendidikan", proyek: "Proyek", pengalaman: "Pengalaman", sertifikat: "Sertifikat", kontak: "Kontak" } as Record<string, string>,
  sections: { about: "Tentang saya", skills: "Keahlian & Kemampuan", education: "Pendidikan Saya", projects: "Proyek unggulan", github: "Aktivitas GitHub", experience: "Pengalaman", certificates: "Sertifikat", contact: "Hubungi Saya" },
  hero: {
    role: "Mahasiswa Teknologi Informasi | Full-Stack Web Developer, Database & IoT Enthusiast",
    intro: "Saya membangun aplikasi web dengan Laravel, merancang basis data PostgreSQL, membuat aplikasi Flutter, dan merangkai sistem IoT.",
    viewProjects: "Lihat proyek", contactMe: "Hubungi saya",
  },
  nametag: {
    aria: "Kartu identitas. Tekan Enter untuk memutar.", photoAlt: "Foto {name}", subtitle: "Full-Stack Web Developer",
    available: "● Terbuka untuk Proyek", backTitle: "Tentang saya",
    backText: "Mahasiswa Teknologi Informasi yang senang mengubah masalah nyata menjadi sistem web, mobile, dan IoT yang rapi.",
    hint: "Tarik bebas • Klik untuk memutar",
  },
  about: {
    hello: "Halo, saya Nathanael",
    p1: "Saya mahasiswa Institut Teknologi Del dengan prodi Teknologi Informasi yang mempelajari cara membangun perangkat lunak, mulai dari memahami kebutuhan, merancang basis data, sampai implementasi.",
    p2: "Saat memecahkan masalah, saya membaginya menjadi bagian kecil, memodelkan datanya, lalu menguji solusi secara bertahap.",
    p3: "Minat saya ada di titik temu web, data, mobile, dan perangkat fisik: dari aplikasi Laravel sampai sensor ESP32 yang mengirim data menjadi informasi berguna.",
    download: "Unduh CV",
    biodata: [
      ["Nama", "Nathanael Septian Sianipar"], ["Status", "Mahasiswa Aktif"], ["Program studi", "D3 Teknologi Informasi"],
      ["Kampus", "Institut Teknologi Del"], ["Semester", "3"], ["Tempat, tanggal lahir", "Jambi, 22 - 09 - 2007"],
      ["Domisili", "Kota Jambi"], ["Bahasa", "Indonesia, English, Deutsch"],
    ] as [string, string][],
  },
  education: {
    logoAlt: "Logo {name}",
    majors: ["D3 Teknologi Informasi", "Saintek"],
    periods: ["2025 – sekarang | Aktif", "2022 – 2025 | Lulus"],
    addresses: ["Jl. Sisingamangaraja, Sitoluama, Laguboti, Toba, Sumatera Utara 22381", "Jl. Pangeran Antasari, Talang Banjar, Jambi Timur, Kota Jambi, Jambi"],
  },
  projects: {
    github: "GitHub", liveDemo: "Live Demo",
    descs: [
      "Masalah: kondisi ruangan sulit dipantau. Solusi: dashboard real-time suhu, kelembapan, dan okupansi.",
      "Masalah: data kependudukan, pendidikan, dan pekerjaan tercecer. Solusi: aplikasi terpusat dengan autentikasi.",
      "Masalah: posisi dan frekuensi karakter manuskrip sulit dihitung. Solusi: basis data dengan cursor PL/pgSQL.",
    ],
  },
  experience: [{ time: "[Tahun]", title: "Proyek kolaborasi tim", text: "[Nama proyek, peranmu, dan hasilnya]" }],
  certs: {
    emptyTitle: "Belum ada foto sertifikat.", emptyPre: "Taruh foto di", emptyPost: "lalu muat ulang.",
    showing: "Menampilkan", of: "dari", certificates: "sertifikat", pagePre: "halaman", pageMid: "dari",
    filterAria: "Filter kategori", viewDetail: "Lihat detail", viewDetailOf: "Lihat detail {title}",
    pagesAria: "Halaman sertifikat", prevPage: "Halaman sebelumnya", nextPage: "Halaman berikutnya", pageN: "Halaman {n}",
    publisher: "Penerbit", issued: "Diterbitkan", description: "Deskripsi", prev: "Sebelumnya", next: "Berikutnya", close: "Tutup",
  },
  github: {
    failed: "Sebagian data GitHub gagal dimuat. Coba lagi beberapa saat.", loading: "Memuat kontribusi...",
    contribIn: "{n} kontribusi di {y}", less: "Sedikit", more: "Banyak", dayTitle: "{date}: {n} kontribusi",
    grandTotal: "Total keseluruhan: {n} kontribusi", statsTitle: "Statistik GitHub",
    stats: ["Total bintang", "Total commit", "Total pull request", "Total issue", "Repositori publik"],
    langsTitle: "Bahasa paling sering dipakai", langsNote: "Berdasarkan jumlah kode di repositori publik (tanpa file bawaan Flutter).",
    totalContrib: "Total kontribusi", streakNow: "Streak saat ini", streakLongest: "Streak terpanjang", viewProfile: "Lihat profil @{user}",
    months: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
  },
  contact: {
    topics: ["Kolaborasi proyek", "Magang / pekerjaan", "Freelance", "Pertanyaan umum"],
    focus: [
      { title: "Pengembangan web", text: "Aplikasi web full-stack, dari antarmuka sampai server." },
      { title: "Basis data & data", text: "Perancangan database, query, dan analisis data." },
      { title: "Mobile & IoT", text: "Aplikasi Flutter dan perangkat terhubung berbasis ESP32." },
    ],
    badge: "Terbuka untuk peluang baru", h1: "Punya proyek atau peluang?", h2: "Mari kita bicarakan.",
    intro: "Ceritakan kebutuhan Anda dan saya akan menanggapinya lewat email. Pesan yang jelas dan ringkas akan membantu diskusi berjalan lebih cepat.",
    formTitle: "Kirim pesan", formIntro: "Isi formulir di bawah. Pesan akan terbuka di aplikasi email Anda, siap dikirim.",
    topic: "Topik", name: "Nama", email: "Email", message: "Pesan", namePh: "Nama lengkap Anda", emailPh: "nama@email.com",
    msgPh: "Ceritakan singkat tentang proyek, peluang, atau pertanyaan Anda.", send: "Kirim pesan",
    subject: "[{topic}] Pesan dari {name}", greet: "Salam,", localTime: "Waktu setempat", drag: "Tarik aku!", home: "Kembalikan", bye: "Dadah!", yawn: "Hoaam...", nightmare: "Hiii! Mimpi buruk!", sweet: "Mimpi indah~", yay: "Bebas!", hi: "Hai!", trapped: "Huhu... terkurung", thanks: "Makasih!",
  },
  footer: {
    desc: "Full-Stack Web Developer dengan minat pada basis data, aplikasi mobile, dan Internet of Things.",
    quick: "Tautan cepat", collab: "Mari berkolaborasi", collabText: "Terbuka untuk proyek, magang, dan kerja sama.",
    contactBtn: "Hubungi saya", rights: "© 2026 {name}. Hak cipta dilindungi.", top: "Kembali ke atas",
  },
  loader: {
    status: ["Menyiapkan antarmuka", "Memuat aset", "Merapikan detail", "Hampir siap", "Selamat datang"],
    portfolio: "Portofolio", aria: "Memuat halaman",
  },
  music: {
    player: "Pemutar musik", empty: "Playlist kosong", missing: "File lagu tidak ditemukan", addHint: "Tambahkan lagu dengan tombol +",
    close: "Tutup pemutar", seek: "Posisi lagu", prev: "Lagu sebelumnya", next: "Lagu berikutnya", pause: "Jeda", play: "Putar",
    mute: "Bisukan", unmute: "Nyalakan suara", volume: "Volume", addDeviceAria: "Tambah lagu dari perangkat", addDevice: "Tambah dari perangkat",
    addLinkAria: "Tambah lagu dari tautan", addLink: "Tambah dari tautan", titlePh: "Judul lagu", artistPh: "Artis",
    urlPh: "Tautan mp3 (https://… atau /music/lagu.mp3)", add: "Tambah", remove: "Hapus {title}", notFoundShort: "File tidak ditemukan",
    none: "Belum ada lagu.", playlist: "Playlist", pauseNamed: "Jeda {title}", playNamed: "Putar {title}", playMusic: "Putar musik",
    by: " oleh {artist}", fileMissingMini: "File lagu belum ada", pressList: "Tekan tombol daftar", putIn: "Taruh di public/music",
    openPlaylist: "Buka playlist", untitled: "Tanpa judul", fromDevice: "Dari perangkat", linkArtist: "Tautan",
  },
};

export type Dict = typeof id;

const en: Dict = {
  meta: { title: "Nathanael Septian Sianipar | Portfolio" },
  common: {
    all: "All", other: "Other", cv: "CV", themeToggle: "Toggle light/dark theme",
    changeLanguage: "Change language", sendEmail: "Send email",
  },
  nav: { tentang: "About", keahlian: "Skills", pendidikan: "Education", proyek: "Projects", pengalaman: "Experience", sertifikat: "Certificates", kontak: "Contact" },
  sections: { about: "About me", skills: "Skills & abilities", education: "My education", projects: "Featured projects", github: "GitHub activity", experience: "Experience", certificates: "Certificates", contact: "Connect With Me" },
  hero: {
    role: "Information Technology Student | Full-Stack Web Developer, Database & IoT Enthusiast",
    intro: "I build web applications with Laravel, design PostgreSQL databases, create Flutter apps, and put together IoT systems.",
    viewProjects: "View projects", contactMe: "Contact me",
  },
  nametag: {
    aria: "ID card. Press Enter to flip.", photoAlt: "Photo of {name}", subtitle: "Full-Stack Web Developer",
    available: "● Available for Projects", backTitle: "About me",
    backText: "An Information Technology student who enjoys turning real problems into clean web, mobile, and IoT systems.",
    hint: "Drag freely • Click to flip",
  },
  about: {
    hello: "Hi, I'm Nathanael",
    p1: "I'm a student at Institut Teknologi Del majoring in Information Technology, learning how to build software, from understanding requirements and designing databases to implementation.",
    p2: "When solving problems, I break them into small parts, model the data, and test the solution step by step.",
    p3: "My interests lie where web, data, mobile, and physical devices meet: from Laravel apps to ESP32 sensors that turn raw data into useful information.",
    download: "Download CV",
    biodata: [
      ["Name", "Nathanael Septian Sianipar"], ["Status", "Active Student"], ["Study program", "D3 Information Technology"],
      ["Campus", "Institut Teknologi Del"], ["Semester", "3"], ["Place, date of birth", "Jambi, 22 - 09 - 2007"],
      ["Residence", "Jambi City"], ["Languages", "Indonesian, English, German"],
    ],
  },
  education: {
    logoAlt: "Logo of {name}",
    majors: ["DIII Information Technology", "Science track"],
    periods: ["2025 – present | Active", "2022 – 2025 | Graduated"],
    addresses: ["Jl. Sisingamangaraja, Sitoluama, Laguboti, Toba, North Sumatra 22381, Indonesia", "Jl. Pangeran Antasari, Talang Banjar, East Jambi, Jambi City, Jambi, Indonesia"],
  },
  projects: {
    github: "GitHub", liveDemo: "Live Demo",
    descs: [
      "Problem: room conditions are hard to monitor. Solution: a real-time dashboard for temperature, humidity, and occupancy.",
      "Problem: population, education, and employment data are scattered. Solution: a centralized application with authentication.",
      "Problem: the position and frequency of manuscript characters are hard to count. Solution: a database using PL/pgSQL cursors.",
    ],
  },
  experience: [{ time: "[Year]", title: "Team collaboration project", text: "[Project name, your role, and the outcome]" }],
  certs: {
    emptyTitle: "No certificate photos yet.", emptyPre: "Put photos in", emptyPost: "then reload.",
    showing: "Showing", of: "of", certificates: "certificates", pagePre: "page", pageMid: "of",
    filterAria: "Category filter", viewDetail: "View details", viewDetailOf: "View details of {title}",
    pagesAria: "Certificate pages", prevPage: "Previous page", nextPage: "Next page", pageN: "Page {n}",
    publisher: "Issuer", issued: "Issued", description: "Description", prev: "Previous", next: "Next", close: "Close",
  },
  github: {
    failed: "Some GitHub data failed to load. Please try again shortly.", loading: "Loading contributions...",
    contribIn: "{n} contributions in {y}", less: "Less", more: "More", dayTitle: "{date}: {n} contributions",
    grandTotal: "Overall total: {n} contributions", statsTitle: "GitHub Statistics",
    stats: ["Total stars", "Total commits", "Total pull requests", "Total issues", "Public repositories"],
    langsTitle: "Most used languages", langsNote: "Based on the amount of code in public repositories (excluding Flutter boilerplate).",
    totalContrib: "Total contributions", streakNow: "Current streak", streakLongest: "Longest streak", viewProfile: "View profile @{user}",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  },
  contact: {
    topics: ["Project collaboration", "Internship / job", "Freelance", "General inquiry"],
    focus: [
      { title: "Web development", text: "Full-stack web applications, from interface to server." },
      { title: "Databases & data", text: "Database design, queries, and data analysis." },
      { title: "Mobile & IoT", text: "Flutter apps and connected devices based on ESP32." },
    ],
    badge: "Open to new opportunities", h1: "Have a project or opportunity?", h2: "Let's talk.",
    intro: "Tell me what you need and I'll reply by email. A clear, concise message helps the discussion move faster.",
    formTitle: "Send a message", formIntro: "Fill in the form below. The message will open in your email app, ready to send.",
    topic: "Topic", name: "Name", email: "Email", message: "Message", namePh: "Your full name", emailPh: "name@email.com",
    msgPh: "Briefly tell me about your project, opportunity, or question.", send: "Send message",
    subject: "[{topic}] Message from {name}", greet: "Best regards,", localTime: "Local time", drag: "Drag me!", home: "Bring back", bye: "Bye!", yawn: "*yawn*", nightmare: "Eek! Bad dream!", sweet: "Sweet dream~", yay: "Free!", hi: "Hi!", trapped: "Boohoo... trapped", thanks: "Thanks!",
  },
  footer: {
    desc: "Full-Stack Web Developer with interests in databases, mobile apps, and the Internet of Things.",
    quick: "Quick links", collab: "Let's collaborate", collabText: "Open to projects, internships, and collaboration.",
    contactBtn: "Contact me", rights: "© 2026 {name}. All rights reserved.", top: "Back to top",
  },
  loader: {
    status: ["Preparing the interface", "Loading assets", "Polishing the details", "Almost ready", "Welcome"],
    portfolio: "Portfolio", aria: "Loading page",
  },
  music: {
    player: "Music player", empty: "Playlist is empty", missing: "Song file not found", addHint: "Add songs with the + button",
    close: "Close player", seek: "Song position", prev: "Previous song", next: "Next song", pause: "Pause", play: "Play",
    mute: "Mute", unmute: "Unmute", volume: "Volume", addDeviceAria: "Add a song from your device", addDevice: "Add from device",
    addLinkAria: "Add a song from a link", addLink: "Add from link", titlePh: "Song title", artistPh: "Artist",
    urlPh: "mp3 link (https://… or /music/song.mp3)", add: "Add", remove: "Remove {title}", notFoundShort: "File not found",
    none: "No songs yet.", playlist: "Playlist", pauseNamed: "Pause {title}", playNamed: "Play {title}", playMusic: "Play music",
    by: " by {artist}", fileMissingMini: "Song file is missing", pressList: "Press the list button", putIn: "Put it in public/music",
    openPlaylist: "Open playlist", untitled: "Untitled", fromDevice: "From device", linkArtist: "Link",
  },
};

const de: Dict = {
  meta: { title: "Nathanael Septian Sianipar | Portfolio" },
  common: {
    all: "Alle", other: "Sonstige", cv: "CV", themeToggle: "Helles/dunkles Design umschalten",
    changeLanguage: "Sprache ändern", sendEmail: "E-Mail senden",
  },
  nav: { tentang: "Über mich", keahlian: "Fähigkeiten", pendidikan: "Ausbildung", proyek: "Projekte", pengalaman: "Erfahrung", sertifikat: "Zertifikate", kontak: "Kontakt" },
  sections: { about: "Über mich", skills: "Fähigkeiten", education: "Meine Ausbildung", projects: "Ausgewählte Projekte", github: "GitHub-Aktivität", experience: "Erfahrung", certificates: "Zertifikate", contact: "Kontakt aufnehmen" },
  hero: {
    role: "Student der Informationstechnologie | Full-Stack-Webentwickler, Datenbank- & IoT-Enthusiast",
    intro: "Ich entwickle Webanwendungen mit Laravel, entwerfe PostgreSQL-Datenbanken, erstelle Flutter-Apps und baue IoT-Systeme.",
    viewProjects: "Projekte ansehen", contactMe: "Kontakt aufnehmen",
  },
  nametag: {
    aria: "Ausweiskarte. Zum Umdrehen Enter drücken.", photoAlt: "Foto von {name}", subtitle: "Full-Stack-Webentwickler",
    available: "● Offen für Projekte", backTitle: "Über mich",
    backText: "Informationstechnologie-Student, der gerne reale Probleme in saubere Web-, Mobile- und IoT-Systeme verwandelt.",
    hint: "Frei ziehen • Zum Drehen klicken",
  },
  about: {
    hello: "Hallo, ich bin Nathanael",
    p1: "Ich bin Student am Institut Teknologi Del im Studiengang Informationstechnologie und lerne, Software zu entwickeln, vom Verstehen der Anforderungen über den Datenbankentwurf bis zur Umsetzung.",
    p2: "Bei der Problemlösung zerlege ich Aufgaben in kleine Teile, modelliere die Daten und teste die Lösung Schritt für Schritt.",
    p3: "Mein Interesse liegt an der Schnittstelle von Web, Daten, Mobile und physischen Geräten: von Laravel-Anwendungen bis zu ESP32-Sensoren, die Daten in nützliche Informationen verwandeln.",
    download: "Lebenslauf herunterladen",
    biodata: [
      ["Name", "Nathanael Septian Sianipar"], ["Status", "Aktiver Student"], ["Studiengang", "D3 Informationstechnologie"],
      ["Hochschule", "Institut Teknologi Del"], ["Semester", "3"], ["Geburtsort, Geburtsdatum", "Jambi, 22.09.2007"],
      ["Wohnort", "Stadt Jambi"], ["Sprachen", "Indonesisch, Englisch, Deutsch"],
    ],
  },
  education: {
    logoAlt: "Logo von {name}",
    majors: ["DIII Information Technology", "Naturwissenschaftlicher Zweig"],
    periods: ["2025 – heute | Aktiv", "2022 – 2025 | Abschluss"],
    addresses: ["Jl. Sisingamangaraja, Sitoluama, Laguboti, Toba, Nordsumatra 22381, Indonesien", "Jl. Pangeran Antasari, Talang Banjar, Ost-Jambi, Stadt Jambi, Jambi, Indonesien"],
  },
  projects: {
    github: "GitHub", liveDemo: "Live-Demo",
    descs: [
      "Problem: Raumbedingungen sind schwer zu überwachen. Lösung: ein Echtzeit-Dashboard für Temperatur, Luftfeuchtigkeit und Belegung.",
      "Problem: Daten zu Bevölkerung, Bildung und Beruf sind verstreut. Lösung: eine zentrale Anwendung mit Authentifizierung.",
      "Problem: Position und Häufigkeit von Schriftzeichen in Manuskripten sind schwer zu zählen. Lösung: eine Datenbank mit PL/pgSQL-Cursorn.",
    ],
  },
  experience: [{ time: "[Jahr]", title: "Teamprojekt", text: "[Projektname, deine Rolle und das Ergebnis]" }],
  certs: {
    emptyTitle: "Noch keine Zertifikatsfotos vorhanden.", emptyPre: "Lege Fotos in", emptyPost: "und lade die Seite neu.",
    showing: "Zeige", of: "von", certificates: "Zertifikaten", pagePre: "Seite", pageMid: "von",
    filterAria: "Kategoriefilter", viewDetail: "Details ansehen", viewDetailOf: "Details zu {title} ansehen",
    pagesAria: "Zertifikatsseiten", prevPage: "Vorherige Seite", nextPage: "Nächste Seite", pageN: "Seite {n}",
    publisher: "Aussteller", issued: "Ausgestellt", description: "Beschreibung", prev: "Zurück", next: "Weiter", close: "Schließen",
  },
  github: {
    failed: "Einige GitHub-Daten konnten nicht geladen werden. Bitte versuche es gleich noch einmal.", loading: "Beiträge werden geladen...",
    contribIn: "{n} Beiträge in {y}", less: "Weniger", more: "Mehr", dayTitle: "{date}: {n} Beiträge",
    grandTotal: "Gesamtsumme: {n} Beiträge", statsTitle: "GitHub-Statistik",
    stats: ["Sterne gesamt", "Commits gesamt", "Pull Requests gesamt", "Issues gesamt", "Öffentliche Repositories"],
    langsTitle: "Am häufigsten genutzte Sprachen", langsNote: "Basierend auf der Codemenge in öffentlichen Repositories (ohne Flutter-Standarddateien).",
    totalContrib: "Beiträge gesamt", streakNow: "Aktuelle Serie", streakLongest: "Längste Serie", viewProfile: "Profil @{user} ansehen",
    months: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
  },
  contact: {
    topics: ["Projektzusammenarbeit", "Praktikum / Job", "Freelance", "Allgemeine Anfrage"],
    focus: [
      { title: "Webentwicklung", text: "Full-Stack-Webanwendungen, von der Oberfläche bis zum Server." },
      { title: "Datenbanken & Daten", text: "Datenbankentwurf, Abfragen und Datenanalyse." },
      { title: "Mobile & IoT", text: "Flutter-Apps und vernetzte Geräte auf Basis von ESP32." },
    ],
    badge: "Offen für neue Möglichkeiten", h1: "Haben Sie ein Projekt oder eine Gelegenheit?", h2: "Lassen Sie uns sprechen.",
    intro: "Schildern Sie mir Ihr Anliegen, und ich antworte per E-Mail. Eine klare, kurze Nachricht beschleunigt das Gespräch.",
    formTitle: "Nachricht senden", formIntro: "Füllen Sie das Formular unten aus. Die Nachricht öffnet sich in Ihrer E-Mail-App und ist versandbereit.",
    topic: "Thema", name: "Name", email: "E-Mail", message: "Nachricht", namePh: "Ihr vollständiger Name", emailPh: "name@email.de",
    msgPh: "Beschreiben Sie kurz Ihr Projekt, Ihre Gelegenheit oder Ihre Frage.", send: "Nachricht senden",
    subject: "[{topic}] Nachricht von {name}", greet: "Viele Grüße,", localTime: "Ortszeit", drag: "Zieh mich!", home: "Zurückholen", bye: "Tschüss!", yawn: "*gähn*", nightmare: "Huch! Alptraum!", sweet: "Schöner Traum~", yay: "Frei!", hi: "Hallo!", trapped: "Buhu... eingesperrt", thanks: "Danke!",
  },
  footer: {
    desc: "Full-Stack-Webentwickler mit Interesse an Datenbanken, mobilen Apps und dem Internet der Dinge.",
    quick: "Schnellzugriff", collab: "Lassen Sie uns zusammenarbeiten", collabText: "Offen für Projekte, Praktika und Zusammenarbeit.",
    contactBtn: "Kontakt aufnehmen", rights: "© 2026 {name}. Alle Rechte vorbehalten.", top: "Nach oben",
  },
  loader: {
    status: ["Oberfläche wird vorbereitet", "Ressourcen werden geladen", "Details werden verfeinert", "Fast fertig", "Willkommen"],
    portfolio: "Portfolio", aria: "Seite wird geladen",
  },
  music: {
    player: "Musikplayer", empty: "Playlist ist leer", missing: "Songdatei nicht gefunden", addHint: "Songs mit der +-Taste hinzufügen",
    close: "Player schließen", seek: "Songposition", prev: "Vorheriger Song", next: "Nächster Song", pause: "Pause", play: "Abspielen",
    mute: "Stummschalten", unmute: "Ton einschalten", volume: "Lautstärke", addDeviceAria: "Song vom Gerät hinzufügen", addDevice: "Vom Gerät hinzufügen",
    addLinkAria: "Song per Link hinzufügen", addLink: "Per Link hinzufügen", titlePh: "Songtitel", artistPh: "Künstler",
    urlPh: "MP3-Link (https://… oder /music/song.mp3)", add: "Hinzufügen", remove: "{title} entfernen", notFoundShort: "Datei nicht gefunden",
    none: "Noch keine Songs.", playlist: "Playlist", pauseNamed: "{title} pausieren", playNamed: "{title} abspielen", playMusic: "Musik abspielen",
    by: " von {artist}", fileMissingMini: "Songdatei fehlt", pressList: "Listen-Taste drücken", putIn: "In public/music ablegen",
    openPlaylist: "Playlist öffnen", untitled: "Ohne Titel", fromDevice: "Vom Gerät", linkArtist: "Link",
  },
};

const DICTS: Record<Lang, Dict> = { id, en, de };

const MONTH_MAP: Record<Lang, Record<string, string>> = {
  id: {},
  en: { Mei: "May", Agu: "Aug", Okt: "Oct", Des: "Dec" },
  de: { Mei: "Mai", Agu: "Aug", Okt: "Okt", Des: "Dez" },
};
// Mengubah singkatan bulan Indonesia di tanggal sertifikat, misalnya "14 Okt 2026" menjadi "14 Oct 2026".
export const localizeDate = (s: string | undefined, lang: Lang) =>
  s?.replace(/\b(Mei|Agu|Okt|Des)\b/g, (m) => MONTH_MAP[lang][m] ?? m);

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict };
const I18nContext = createContext<Ctx>({ lang: "id", setLang: () => {}, t: id });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");

  // Bahasa pilihan pengunjung dibaca setelah halaman tampil (server selalu merender bahasa Indonesia).
  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved === "en" || saved === "de" || saved === "id") setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = DICTS[lang].meta.title;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch {}
  }, []);

  const value = useMemo(() => ({ lang, setLang, t: DICTS[lang] }), [lang, setLang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);