import { useEffect } from 'react';
import SiteHeader from '@/components/SiteHeader';
import Hero from '@/components/Hero';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import ProjectV from '@/components/sections/ProjectV';
import Video from '@/components/sections/Video';
import Work from '@/components/sections/Work';
import Publications from '@/components/sections/Publications';
import Awards from '@/components/sections/Awards';
import Contact from '@/components/sections/Contact';

/** Page composition only — all copy lives in `@/data/content`, all markup in the section components. */
export default function Home() {
  useEffect(() => {
    if (window.location.hash) {
      const el = document.getElementById(window.location.hash.slice(1));
      if (el) setTimeout(() => el.scrollIntoView(), 300);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Experience />
        <ProjectV />
        <Video />
        <Work />
        <Publications />
        <Awards />
      </main>
      <Contact />
    </div>
  );
}
