export default function Section({ id, number, label, title, dark = false, children }: {
  id: string; number: string; label: string; title: string; dark?: boolean; children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={dark ? "on-dark bg-ink text-paper" : ""}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <p className={`mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-widest ${dark ? "text-orange" : "text-blue"}`}>
          <span className="rounded-full bg-orange px-3 py-1 text-ink">{number}</span>{label}
        </p>
        <h2 id={`${id}-title`} className="mb-12 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}
