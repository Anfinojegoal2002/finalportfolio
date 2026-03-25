function Header() {
  return (
    <header className="fixed left-0 top-0 z-20 flex w-full items-center justify-between px-4 py-5 md:px-10">
      <p className="m-0 text-[0.76rem] uppercase tracking-[0.28em] text-creamMuted">Full Stack </p>
      <nav className="flex gap-3 md:gap-5">
        <a
          className="text-[0.72rem] uppercase tracking-[0.08em] text-cream/80 transition hover:text-roseGoldSoft md:text-[0.84rem]"
          href="#skills"
        >
          Skills
        </a>
        <a
          className="text-[0.72rem] uppercase tracking-[0.08em] text-cream/80 transition hover:text-roseGoldSoft md:text-[0.84rem]"
          href="#projects"
        >
          Projects
        </a>
        <a
          className="text-[0.72rem] uppercase tracking-[0.08em] text-cream/80 transition hover:text-roseGoldSoft md:text-[0.84rem]"
          href="#education"
        >
          Education
        </a>
        <a
          className="text-[0.72rem] uppercase tracking-[0.08em] text-cream/80 transition hover:text-roseGoldSoft md:text-[0.84rem]"
          href="#contact"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}

export default Header;
