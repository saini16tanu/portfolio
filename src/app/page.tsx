import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Providers from "@/components/Providers";
import ScrollHud from "@/components/ScrollHud";
import About from "@/components/sections/About";
import Coding from "@/components/sections/Coding";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import OpenSource from "@/components/sections/OpenSource";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import SceneLoader from "@/components/three/SceneLoader";
import { getCodingStats, getMergedPRs } from "@/lib/live";

export default async function Home() {
  // cached on the server, refreshed every 6 hours (see src/lib/live.ts)
  const [coding, prs] = await Promise.all([getCodingStats(), getMergedPRs()]);
  return (
    <Providers>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-[#0c0a0e]"
      >
        Skip to content
      </a>
      <div className="dot-grid" aria-hidden />
      <SceneLoader />
      <Navbar />
      <ScrollHud />
      <main id="main">
        <Hero />
        <Marquee />
        <About solved={coding.total} />
        <Coding stats={coding} />
        <Projects />
        <OpenSource data={prs} />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <Cursor />
    </Providers>
  );
}
