import Aura from "@/components/Aura";

const tones = {
  paper: { section: "tone-paper", tag: "pill-dark" },
  ink: { section: "panel tone-ink on-dark", tag: "pill-amber" },
  blue: { section: "panel tone-blue on-dark", tag: "pill-amber" },
  amber: { section: "panel tone-amber on-amber", tag: "pill-dark" },
};

export default function Section({ id, number, label, title, description, tone = "paper", aside, children }: {
  id: string; number: string; label: string; title: string; description?: string; tone?: keyof typeof tones; aside?: React.ReactNode; children: React.ReactNode;
}) {
  const t = tones[tone];
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative isolate ${t.section}`}>
      <Aura />
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
        <p className={`mb-6 inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[0.18em] ${t.tag}`}>
          <span>{number}</span><span aria-hidden="true">·</span><span>{label}</span>
        </p>
        <div className={description ? "mb-14 max-w-3xl" : "max-w-3xl"}>
          <h2 id={`${id}-title`} className={`${description ? "mb-4" : "mb-14"} font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl`}>{title}</h2>
          {description && <p className="text-base leading-relaxed opacity-80 md:text-lg">{description}</p>}
        </div>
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
