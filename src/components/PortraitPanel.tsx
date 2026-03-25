type PortraitPanelProps = {
  parallax: number;
  imageSrc: string;
};

function PortraitPanel({ parallax, imageSrc }: PortraitPanelProps) {
  return (
    <aside className="relative flex justify-center px-4 pb-6 pt-[4.5rem] lg:px-8 lg:pt-[5.4rem]">
      <div
        className="relative h-[min(58vh,620px)] w-[min(420px,88%)] overflow-hidden rounded-[22px] bg-[#090909] shadow-[0_40px_70px_rgba(0,0,0,0.58),0_0_120px_rgba(183,119,114,0.16)] lg:sticky lg:top-[4.9rem]"
        style={{ transform: `translateY(${parallax}px)` }}
      >
        <div className="absolute inset-0 z-[1] bg-[linear-gradient(115deg,rgba(0,0,0,0.74),transparent_42%),linear-gradient(185deg,transparent,rgba(0,0,0,0.64))]" />
        <img
          src={imageSrc}
          alt="Full stack developer portrait in dramatic monochrome lighting"
          className="h-full w-full scale-105 object-cover grayscale contrast-125 brightness-90"
        />
        <div className="absolute bottom-6 left-6 z-[2]">
          <p className="m-0 font-display text-[1.55rem]">Anfino Jegoal</p>
          <p className="mt-1 text-[0.78rem] uppercase tracking-[0.19em] text-creamMuted">Full Stack Developer</p>
        </div>
      </div>
    </aside>
  );
}

export default PortraitPanel;
