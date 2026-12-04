const tones = {
  paper: { section: "text-ink", tag: "bg-ink text-paper" },
  ink: { section: "on-dark grid-lines bg-ink text-paper", tag: "bg-orange text-ink" },
  blue: { section: "on-dark bg-blue text-white", tag: "bg-orange text-ink" },
  orange: { section: "on-orange bg-orange text-ink", tag: "bg-ink text-paper" },
};

export default function Section({ id, number, label, title, tone = "paper", aside, children }: {
  id: string; number: string; label: string; title: string; tone?: keyof typeof tones; aside?: React.ReactNode; children: React.ReactNode;
}) {
  const t = tones[tone];
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`border-b-2 border-ink ${t.section}`}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <p className={`mb-6 inline-flex items-center gap-3 px-4 py-2 text-sm font-bold uppercase tracking-widest ${t.tag}`}>
          <span>{number}</span><span aria-hidden="true">/</span><span>{label}</span>
        </p>
        <h2 id={`${id}-title`} className="mb-14 max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">{title}</h2>
        {aside ? (
          <div className="section-aside-layout">
            <div className="section-aside-main">{children}</div>
            <aside className="section-aside">{aside}</aside>
          </div>
        ) : children}
      </div>
    </section>
  );
}
