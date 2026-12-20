import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import About from "@/components/About";
import Skills from "@/components/Skills";
import GithubActivity from "@/components/GithubActivity";
import Education from "@/components/Education";
import Certificates from "@/components/Certificates";
import Footer from "@/components/Footer";
import Timeline from "@/components/Timeline";
import MusicPlayer from "@/components/MusicPlayer";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top" className="mx-auto max-w-6xl px-5">
        <Hero />

        <Reveal id="tentang" titleKey="about"><About /></Reveal>

        <Reveal id="keahlian" titleKey="skills"><Skills /></Reveal>

        <Reveal id="pendidikan" titleKey="education"><Education /></Reveal>

        <Reveal id="proyek" titleKey="projects"><Projects /></Reveal>

        <Reveal id="github" titleKey="github"><GithubActivity /></Reveal>

        <Reveal id="pengalaman" titleKey="experience"><Timeline /></Reveal>

        <Reveal id="sertifikat" titleKey="certificates">
          <Certificates />
        </Reveal>

        <Reveal id="kontak" titleKey="contact"><Contact /></Reveal>
      </main>
      <Footer />
      <MusicPlayer />
    </>
  );
}
