export default function Section({ id, number, label, title, dark = false, aside, children }: {
  id: string; number: string; label: string; title: string; dark?: boolean; aside?: React.ReactNode; children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={dark ? "on-dark text-paper" : "section-light"}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <p className={`mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-widest ${dark ? "text-orange" : "text-blue"}`}>
          <span className="rounded-sm bg-orange px-3 py-1 text-ink">{number}</span>{label}
        </p>
        {aside ? (
          <div className="section-aside-layout">
            <div className="section-aside-main">
              <h2 id={`${id}-title`} className="section-title mb-12 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">{title}</h2>
              {children}
            </div>
            <aside className="section-aside">{aside}</aside>
          </div>
        ) : (
          <>
            <h2 id={`${id}-title`} className="section-title mb-12 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">{title}</h2>
            {children}
          </>
        )}
      </div>
    </section>
  );
}
