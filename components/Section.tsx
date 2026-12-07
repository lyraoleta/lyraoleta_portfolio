import Aura from "@/components/Aura";

const tones = {
  paper: { section: "panel tone-ink on-dark", tag: "pill-amber" },
  ink: { section: "panel tone-ink on-dark", tag: "pill-amber" },
};

export function SectionHeading({ title, description, tone = "ink", level = "h2", id, headerInMain = false }: {
  title: string;
  description?: string;
  tone?: keyof typeof tones;
  level?: "h2" | "h3";
  id?: string;
  headerInMain?: boolean;
}) {
  const Heading = level;
  const isMainHeading = level === "h2";
  const descriptionColor = "text-paper/80";

  return (
    <>
      <Heading
        id={id}
        className={`${isMainHeading ? "text-3xl font-semibold sm:text-4xl md:text-5xl" : "text-2xl font-extrabold sm:text-3xl"} max-w-3xl font-display leading-[1.1] tracking-tight ${description ? "mb-4" : "mb-14"}`}
      >
        {title}
      </Heading>
      {description && (
        <p className={`${isMainHeading && headerInMain ? "mb-8" : isMainHeading ? "mb-14" : "mb-6"} max-w-3xl text-base leading-relaxed ${descriptionColor}`}>
          {description}
        </p>
      )}
    </>
  );
}

export default function Section({ id, number, label, title, description, tone = "ink", aside, headerInMain = false, children }: {
  id: string; number: string; label: string; title: string; description?: string; tone?: keyof typeof tones; aside?: React.ReactNode; headerInMain?: boolean; children: React.ReactNode;
}) {
  const t = tones[tone];
  const sectionHeader = (
    <>
      <p className={`mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] ${t.tag}`}>
        <span>{number}</span><span aria-hidden="true">·</span><span>{label}</span>
      </p>
      <SectionHeading
        title={title}
        description={description}
        tone={tone}
        id={`${id}-title`}
        headerInMain={headerInMain}
      />
    </>
  );

  return (
    <section id={id} aria-labelledby={`${id}-title`} data-scroll-reveal="" className={`relative isolate scroll-mt-28 ${t.section}`}>
      <Aura />
      <div className="mx-auto max-w-5xl px-6 py-28 sm:px-10 lg:px-12 md:py-36">
        {aside && headerInMain ? (
          <div className="section-aside-layout">
            <div className="section-aside-main">{sectionHeader}{children}</div>
            <aside data-spotlight="" className="section-aside" aria-labelledby={`${id}-aside-title`}>{aside}</aside>
          </div>
        ) : (
          <>
            {sectionHeader}
            {aside ? (
              <div className="section-aside-layout">
                <div className="section-aside-main">{children}</div>
                <aside data-spotlight="" className="section-aside" aria-labelledby={`${id}-aside-title`}>{aside}</aside>
              </div>
            ) : children}
          </>
        )}
      </div>
    </section>
  );
}
