import type { CaseStudy } from "../types/caseStudy";

type CaseStudiesSectionProps = {
  caseStudies: CaseStudy[];
  activeCase: number;
  onSelectCase: (index: number) => void;
};

function CaseStudiesSection({ caseStudies, activeCase, onSelectCase }: CaseStudiesSectionProps) {
  const currentCase = caseStudies[activeCase];

  return (
    <>
      <p className="m-0 text-[0.77rem] uppercase tracking-[0.24em] text-roseGoldSoft">Portfolio 2026</p>
      <h1 className="mb-5 mt-3 max-w-[10.5ch] font-display text-[clamp(2.4rem,6.4vw,5.6rem)] leading-[0.97] tracking-[-0.02em]">
        Full-stack products with
        <br />
        performance and precision.
      </h1>
      <p className="m-0 max-w-[54ch] leading-8 text-creamMuted">
        I build end-to-end web applications from robust backend systems to polished frontend interfaces, focused on
        scalability, reliability, and user-centered experiences.
      </p>

      <article
        id="projects"
        key={currentCase.title}
        className="case-study mt-8 animate-fadeSlide border border-creamMuted/25 bg-[linear-gradient(140deg,rgba(36,32,30,0.85),rgba(22,20,19,0.72))] p-5 shadow-[0_24px_56px_rgba(0,0,0,0.35)] md:p-6"
      >
        <p className="m-0 text-[0.72rem] uppercase tracking-[0.16em] text-roseGoldSoft">{currentCase.category}</p>
        <h2 className="mb-3 mt-2 font-display text-[clamp(1.55rem,3.4vw,2.7rem)] leading-[0.97] tracking-[-0.02em]">
          {currentCase.title}
        </h2>
        <p className="m-0 leading-7 text-creamMuted">{currentCase.copy}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {currentCase.tags.map((tag) => (
            <span
              key={tag}
              className="border border-roseGoldSoft/45 px-[0.6rem] py-[0.34rem] text-[0.72rem] uppercase tracking-[0.06em] text-[#f6d8d4]"
            >
              {tag}
            </span>
          ))}
        </div>
        <a href="#contact" className="mt-5 inline-block border-b border-cream/50 text-[0.86rem] uppercase tracking-[0.09em] text-cream">
          View project details
        </a>
      </article>

      <div className="mt-4 flex gap-2" aria-label="Select case study">
        {caseStudies.map((item, index) => (
          <button
            key={item.title}
            type="button"
            className={`h-[3px] w-[42px] cursor-pointer border-0 p-0 transition ${
              index === activeCase ? "scale-x-105 bg-roseGold" : "bg-cream/25"
            }`}
            onClick={() => onSelectCase(index)}
            aria-label={`Open ${item.title}`}
          />
        ))}
      </div>
    </>
  );
}

export default CaseStudiesSection;
