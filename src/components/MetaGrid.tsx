function MetaGrid() {
  return (
    <div className="mt-9 grid grid-cols-1 gap-3 md:grid-cols-2">
      <article id="skills" className="meta-card min-h-[124px] border border-creamMuted/25 bg-charcoalSoft/80 p-4">
        <p className="mb-2 text-[0.74rem] uppercase tracking-[0.15em] text-roseGoldSoft">Skills</p>
        <ul className="m-0 list-disc pl-5 text-creamMuted">
          <li className="mb-1 leading-[1.6]">Frontend: React, Next.js, TypeScript, Tailwind CSS</li>
          <li className="mb-1 leading-[1.6]">Backend: Node.js, Express, Python, REST APIs</li>
          <li className="mb-1 leading-[1.6]">Database: PostgreSQL, MongoDB, Redis</li>
          <li className="leading-[1.6]">DevOps: Docker, CI/CD, AWS</li>
        </ul>
      </article>
      <article id="education" className="meta-card min-h-[124px] border border-creamMuted/25 bg-charcoalSoft/80 p-4">
        <p className="mb-2 text-[0.74rem] uppercase tracking-[0.15em] text-roseGoldSoft">Education</p>
        <p className="m-0 leading-7 text-creamMuted">B.Tech in Computer Science</p>
        <p className="m-0 leading-7 text-creamMuted">2022 - 2026</p>
        <p className="m-0 leading-7 text-creamMuted">Focus: Software Engineering, Cloud Systems, Data Structures</p>
      </article>
      <article id="contact" className="meta-card min-h-[124px] border border-creamMuted/25 bg-charcoalSoft/80 p-4 md:col-span-2">
        <p className="mb-2 text-[0.74rem] uppercase tracking-[0.15em] text-roseGoldSoft">Contact</p>
        <p className="m-0 leading-7 text-creamMuted">Open to full-time and freelance opportunities.</p>
        <a className="leading-7 text-creamMuted" href="mailto:hello@developer.dev">
          hello@developer.dev
        </a>
      </article>
    </div>
  );
}

export default MetaGrid;
