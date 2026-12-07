import Aura from "@/components/Aura";

const tones = {
  paper: { section: "tone-paper", tag: "pill-dark" },
  ink: { section: "panel tone-ink on-dark", tag: "pill-amber" },
};

export function SectionHeading({ title, subtitle, description, tone = "paper", level = "h2", id, headerInMain = false }: {
  title: string;
  subtitle?: string;
  description?: string;
  tone?: keyof typeof tones;
  level?: "h2" | "h3";
  id?: string;
  headerInMain?: boolean;
}) {
  const Heading = level;
  const isMainHeading = level === "h2";
  const descriptionColor = tone === "ink" ? "text-paper/80" : "text-ink/75";
  const subtitleColor = tone === "ink" ? "text-orange" : "text-blue";

  return (
    <>
      <Heading
        id={id}
        className={`${isMainHeading ? "text-3xl font-semibold sm:text-4xl md:text-5xl" : "text-2xl font-extrabold sm:text-3xl"} max-w-3xl font-display leading-[1.1] tracking-tight ${subtitle ? "" : description ? "mb-4" : "mb-14"}`}
      >
        {title}
      </Heading>
      {subtitle && (
        <p className={`mt-2 max-w-3xl font-display text-lg font-bold leading-snug sm:text-xl ${subtitleColor} ${description ? "mb-4" : "mb-14"}`}>
          {subtitle}
        </p>
      )}
      {description && (
        <p className={`${isMainHeading && headerInMain ? "mb-8" : isMainHeading ? "mb-14" : "mb-6"} max-w-3xl text-base leading-relaxed ${descriptionColor}`}>
          {description}
        </p>
      )}
    </>
  );
}

export default function Section({ id, number, label, title, subtitle, description, tone = "paper", aside, headerInMain = false, children }: {
  id: string; number: string; label: string; title: string; subtitle?: string; description?: string; tone?: keyof typeof tones; aside?: React.ReactNode; headerInMain?: boolean; children: React.ReactNode;
}) {
  const t = tones[tone];
  const sectionHeader = (
    <>
      <p className={`mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] ${t.tag}`}>
        <span>{number}</span><span aria-hidden="true">·</span><span>{label}</span>
      </p>
      <SectionHeading
        title={title}
        subtitle={subtitle}
        description={description}
        tone={tone}
        id={`${id}-title`}
        headerInMain={headerInMain}
      />
    </>
  );

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative isolate scroll-mt-28 ${t.section}`}>
      <Aura />
      <div className="mx-auto max-w-5xl px-6 py-28 sm:px-10 lg:px-12 md:py-36">
        {aside && headerInMain ? (
          <div className="section-aside-layout">
            <div className="section-aside-main">{sectionHeader}{children}</div>
            <aside className="section-aside" aria-labelledby={`${id}-aside-title`}>{aside}</aside>
          </div>
        ) : (
          <>
            {sectionHeader}
            {aside ? (
              <div className="section-aside-layout">
                <div className="section-aside-main">{children}</div>
                <aside className="section-aside" aria-labelledby={`${id}-aside-title`}>{aside}</aside>
              </div>
            ) : children}
          </>
        )}
      </div>
    </section>
  );
}
