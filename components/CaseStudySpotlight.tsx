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
                As Social Media Manager &amp; Social Media Marketing Committee Head for Diwa Cinematiko Production (CCC), I helped keep event campaigns, carousels, and recurring updates clear and cohesive. Alongside layout design, I maintained a centralized workflow tracker, file organization, and pre-publish checks so teammates could move smoothly without chasing assets.
              </p>

              <div className="case-study-metrics">
                <div className="case-study-metric">
                  <strong>1,149,497</strong>
                  <span>Facebook post views (+64% vs. prior 188 days)</span>
                </div>
                <div className="case-study-metric">
                  <strong>105</strong>
                  <span>Posts in run · 3-person committee</span>
                </div>
              </div>

              <ul className="case-study-responsibilities">
                {responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </div>

            <aside className="case-study-diagram" aria-label="Diwa Cinematiko Production workflow and handoff diagram">
              <p className="case-study-diagram-eyebrow">ASSET &amp; INFO FLOW</p>
              <h3 className="case-study-diagram-title">Workflow &amp; Release Snapshot</h3>
              <ol className="case-study-diagram-flow">
                <li>
                  <span className="case-study-diagram-number">01</span>
                  <div>
                    <h4>Team &amp; Inputs</h4>
                    <p>
                      <strong>3-Person Committee</strong><br />
                      1 Layout Artist · 2 Copywriters<br />
                      <strong>Technical Committee</strong><br />
                      Event dates · locations · theme
                    </p>
                  </div>
                </li>
                <li>
                  <span className="case-study-diagram-number">02</span>
                  <div>
                    <h4>Central Hub</h4>
                    <p><strong>Google Sheets Tracker &amp; File Hygiene</strong><br />Task assignments · Canva links · caption/layout QA</p>
                  </div>
                </li>
                <li>
                  <span className="case-study-diagram-number">03</span>
                  <div>
                    <h4>Layout Execution</h4>
                    <p><strong>Canva &amp; Affinity</strong><br />Key visuals · carousels · posts · banners · printables</p>
                  </div>
                </li>
                <li>
                  <span className="case-study-diagram-number">04</span>
                  <div>
                    <h4>Release</h4>
                    <p><strong>Scheduled Facebook Publishing</strong><br />After layout, copy, and event facts are verified</p>
                  </div>
                </li>
              </ol>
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
