import Navbar from "@/components/Navbar";
import InteractiveNametag from "@/components/InteractiveNametag";
import Reveal from "@/components/Reveal";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import About from "@/components/About";
import Skills from "@/components/Skills";
import GithubActivity from "@/components/GithubActivity";
import { EXPERIENCE } from "@/riwayat";
import Education from "@/components/Education";
import Certificates from "@/components/Certificates";
import Footer from "@/components/Footer";
import Timeline from "@/components/Timeline";
import MusicPlayer from "@/components/MusicPlayer";
import { SocialRow } from "@/components/Icons";
import { PROFILE } from "@/config";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top" className="mx-auto max-w-6xl px-5">
        <section className="relative z-30 grid items-center gap-12 py-16 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">{PROFILE.name}</h1>
            <p className="mt-4 font-mono text-sm text-accent">{PROFILE.role}</p>
            <p className="mt-5 max-w-xl text-muted">Saya membangun aplikasi web dengan Laravel, merancang basis data PostgreSQL, membuat aplikasi Flutter, dan merangkai sistem IoT.</p>
            <div className="my-6 flex gap-3">
              <a href="#proyek" className="btn">Lihat proyek</a>
              <a href="#kontak" className="box px-4 py-2 text-sm">Hubungi saya</a>
            </div>
            <SocialRow />
          </div>
          <InteractiveNametag />
        </section>

        <Reveal id="tentang" title="Tentang saya"><About /></Reveal>

        <Reveal id="keahlian" title="Skills & abilities"><Skills /></Reveal>

        <Reveal id="pendidikan" title="My education"><Education /></Reveal>

        <Reveal id="proyek" title="Proyek unggulan"><Projects /></Reveal>

        <Reveal id="github" title="GitHub activity"><GithubActivity /></Reveal>

        <Reveal id="pengalaman" title="Pengalaman"><Timeline items={EXPERIENCE} /></Reveal>

        <Reveal id="sertifikat" title="Sertifikat">
          <Certificates />
        </Reveal>

        <Reveal id="kontak" title="Connect With Me"><Contact /></Reveal>
      </main>
      <Footer />
      <MusicPlayer />
    </>
  );
}
