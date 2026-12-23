import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";
import { LangProvider } from "@/i18n";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: "Nathanael Septian Sianipar | Portofolio",
  description: "Full-Stack Web Developer, Database & IoT Enthusiast",
};

// Dijalankan di <head> sebelum halaman tampil: pasang tema tersimpan dan sembunyikan preloader bagi yang sudah melihatnya.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch(e){}`;
const preloaderScript = `try{if(sessionStorage.getItem("preloader-seen"))document.documentElement.dataset.preloader="seen"}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript + preloaderScript }} /></head>
      <body><LangProvider><Preloader />{children}</LangProvider></body>
    </html>
  );
}