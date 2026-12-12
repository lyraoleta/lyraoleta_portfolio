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
          <p className="case-study-eyebrow pill-amber">
            CASE STUDY <span aria-hidden="true">·</span> DIWA CINEMATIKO PRODUCTION
          </p>
          <h2 id="case-study-title">Consistent visuals across a 105-post run.</h2>
        </header>

        <div className="case-study-card">
          <div className="case-study-grid">
            <div className="case-study-copy">
              <p className="case-study-summary">
                As Social Media Manager &amp; Layout Head for Diwa Cinematiko Production (CCC), I helped keep event campaigns, carousels, and recurring updates clear and cohesive. Alongside layout design, I maintained a centralized workflow tracker, file organization, and pre-publish checks so teammates could move smoothly without chasing assets.
              </p>

              <div className="case-study-metrics">
                <div className="case-study-metric">
                  <strong>1,149,497</strong>
                  <span>Facebook post views (+64% vs. prior 188 days)</span>
                </div>
                <div className="case-study-metric">
                  <strong>105</strong>
                  <span>Posts in run · 3-person committee (1 layout, 2 copy)</span>
                </div>
              </div>

              <ul className="case-study-responsibilities">
                {responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </div>

            <aside className="case-study-preview" aria-label="Diwa Cinematiko Production workflow and release snapshot">
              <div className="case-study-preview-header">
                <span className="case-study-preview-mark" aria-hidden="true">DC</span>
                <div>
                  <p>DIWA CINEMATIKO PRODUCTION</p>
                  <h3>Workflow &amp; Release Snapshot</h3>
                </div>
              </div>
              <div className="case-study-preview-info">
                <div>
                  <p>COMMITTEE STRUCTURE</p>
                  <strong>3-Person Committee</strong>
                  <span>1 Layout · 2 Copy</span>
                </div>
                <div>
                  <p>WEEKLY CADENCE</p>
                  <strong>5–10 Posts/Week</strong>
                </div>
              </div>

              <ol className="case-study-flow" aria-label="Workflow steps">
                <li><span>01</span><strong>Layout</strong></li>
                <li><span>02</span><strong>Tracker &amp; QA</strong></li>
                <li><span>03</span><strong>Scheduled</strong></li>
              </ol>
              <p className="case-study-preview-note">TRACKER · FILES · PRE-PUBLISH CHECKS</p>
            </aside>
          </div>

          <p className="case-study-footnote">
            Organization work for CCC Diwa Cinematiko Production · Metrics reflect tracked campaign &amp; post data.
          </p>
        </div>
      </div>
    </section>
  );
}
