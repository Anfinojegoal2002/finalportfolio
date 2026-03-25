import { useEffect, useState } from "react";
import portrait from "./assets/myimage.png";
import BackgroundTexture from "./components/BackgroundTexture";
import CaseStudiesSection from "./components/CaseStudiesSection";
import Cursor from "./components/Cursor";
import Header from "./components/Header";
import MetaGrid from "./components/MetaGrid";
import PortraitPanel from "./components/PortraitPanel";
import { caseStudies } from "./data/caseStudies";

function App() {
  const [activeCase, setActiveCase] = useState<number>(0);
  const [parallax, setParallax] = useState<number>(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveCase((prev) => (prev + 1) % caseStudies.length);
    }, 5200);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setParallax(window.scrollY * 0.1);
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="relative min-h-screen isolate bg-[linear-gradient(165deg,#0d0c0c,#121110)] text-cream"
      style={{
        backgroundImage:
          "radial-gradient(circle at 12% 18%, rgba(183, 119, 114, 0.22), transparent 32%), radial-gradient(circle at 88% 100%, rgba(183, 119, 114, 0.14), transparent 28%), linear-gradient(165deg, #0d0c0c, #121110)",
      }}
    >
      <BackgroundTexture />
      <Cursor />
      <Header />

      <main className="grid min-h-screen grid-cols-1 lg:grid-cols-[43%_57%]">
        <PortraitPanel parallax={parallax} imageSrc={portrait} />

        <section className="px-4 pb-12 pt-6 md:px-8 lg:px-14 lg:pb-12 lg:pt-[8rem]">
          <CaseStudiesSection caseStudies={caseStudies} activeCase={activeCase} onSelectCase={setActiveCase} />
          <MetaGrid />
        </section>
      </main>
    </div>
  );
}

export default App;
