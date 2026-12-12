import Aura from "@/components/Aura";

const responsibilities = [
  "Designed event key visuals, carousels, posts, banners, and printables in Canva and Affinity",
  "Maintained 1 centralized Google Sheets tracker for task status, Canva links, and caption/layout QA",
  "Organized file hygiene and timed Facebook publishing schedules across committee workflows",
  "Coordinated with the Technical Committee to verify event dates, locations, and attire details before posting",
];

export default function CaseStudySpotlight() {
  return (
    <section
      className="case-study panel tone-ink on-dark relative isolate"
      aria-labelledby="case-study-title"
      data-scroll-reveal=""
    >
      <Aura />
      <div className="case-study-inner">
        <header className="case-study-header">
          <p className="case-study-eyebrow mb-5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] pill-amber">
            CASE STUDY <span aria-hidden="true">·</span> DIWA CINEMATIKO PRODUCTION
          </p>
          <h2 id="case-study-title" className="max-w-3xl font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl">
            Consistent visuals across a 105-post run.
          </h2>
        </header>

        <div className="case-study-card glass interactive-card no-hover-lift" data-scroll-reveal="" data-spotlight="">
          <div className="case-study-grid">
            <div className="case-study-copy">
              <p className="case-study-summary max-w-3xl text-sm leading-relaxed">
                As Social Media Manager &amp; Social Media Marketing Committee Head for Diwa Cinematiko Production (CCC), I helped keep event campaigns, carousels, and recurring updates clear and cohesive. Alongside layout design, I maintained a centralized workflow tracker, file organization, and pre-publish checks so teammates could move smoothly without chasing assets.
              </p>

              <div className="case-study-metrics">
                <div className="case-study-metric glass interactive-card no-hover-lift p-5" data-scroll-reveal="" data-spotlight="">
                  <strong className="block font-display text-3xl font-extrabold leading-none tracking-tight text-orange sm:text-4xl">1,149,497</strong>
                  <span className="mt-2 block text-sm leading-relaxed text-paper/80">Facebook post views (+64% vs. prior 188 days)</span>
                </div>
                <div className="case-study-metric glass interactive-card no-hover-lift p-5" data-scroll-reveal="" data-spotlight="">
                  <strong className="block font-display text-3xl font-extrabold leading-none tracking-tight text-orange sm:text-4xl">105</strong>
                  <span className="mt-2 block text-sm leading-relaxed text-paper/80">Posts in run · 3-person committee</span>
                </div>
              </div>

              <ul className="case-study-responsibilities text-sm leading-relaxed text-paper/85">
                {responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>

              <a href="#portfolio" data-portfolio-filter="Social Media" className="btn btn-ghost mt-6 inline-flex items-center gap-2 !px-4 !py-2 text-sm">
                View related work ↓
              </a>
            </div>

            <aside className="case-study-diagram" aria-label="Diwa Cinematiko Production workflow and handoff diagram">
              <p className="case-study-diagram-eyebrow text-xs font-bold uppercase tracking-[0.16em] text-orange">ASSET &amp; INFO FLOW</p>
              <h3 className="case-study-diagram-title mt-2 font-display text-2xl font-extrabold leading-[1.1] tracking-tight sm:text-3xl">Workflow &amp; Release Snapshot</h3>
              <ol className="case-study-diagram-flow">
                <li className="glass interactive-card no-hover-lift p-3" data-scroll-reveal="" data-spotlight="">
                  <span className="case-study-diagram-number font-display text-sm font-extrabold tabular-nums text-orange">01</span>
                  <div>
                    <h4 className="font-display text-lg font-bold leading-snug">Team &amp; Inputs</h4>
                    <p className="mt-1 text-sm leading-relaxed text-paper/80">
                      <strong className="font-semibold text-paper">3-Person Committee</strong><br />
                      1 Layout Artist · 2 Copywriters<br />
                      <strong className="font-semibold text-paper">Technical Committee</strong><br />
                      Event dates · locations · theme
                    </p>
                  </div>
                </li>
                <li className="glass interactive-card no-hover-lift p-3" data-scroll-reveal="" data-spotlight="">
                  <span className="case-study-diagram-number font-display text-sm font-extrabold tabular-nums text-orange">02</span>
                  <div>
                    <h4 className="font-display text-lg font-bold leading-snug">Central Hub</h4>
                    <p className="mt-1 text-sm leading-relaxed text-paper/80"><strong className="font-semibold text-paper">Google Sheets Tracker &amp; File Hygiene</strong><br />Task assignments · Canva links · caption/layout QA</p>
                  </div>
                </li>
                <li className="glass interactive-card no-hover-lift p-3" data-scroll-reveal="" data-spotlight="">
                  <span className="case-study-diagram-number font-display text-sm font-extrabold tabular-nums text-orange">03</span>
                  <div>
                    <h4 className="font-display text-lg font-bold leading-snug">Layout Execution</h4>
                    <p className="mt-1 text-sm leading-relaxed text-paper/80"><strong className="font-semibold text-paper">Canva &amp; Affinity</strong><br />Key visuals · carousels · posts · banners · printables</p>
                  </div>
                </li>
                <li className="glass interactive-card no-hover-lift p-3" data-scroll-reveal="" data-spotlight="">
                  <span className="case-study-diagram-number font-display text-sm font-extrabold tabular-nums text-orange">04</span>
                  <div>
                    <h4 className="font-display text-lg font-bold leading-snug">Release</h4>
                    <p className="mt-1 text-sm leading-relaxed text-paper/80"><strong className="font-semibold text-paper">Scheduled Facebook Publishing</strong><br />After layout, copy, and event facts are verified</p>
                  </div>
                </li>
              </ol>
            </aside>
          </div>

          <p className="case-study-footnote text-sm leading-relaxed text-paper/65">
            Organization work for CCC Diwa Cinematiko Production · Metrics reflect tracked campaign &amp; post data.
          </p>
        </div>
      </div>
    </section>
  );
}
