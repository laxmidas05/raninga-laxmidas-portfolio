import SectionHeading from "../components/SectionHeading";
import { siteData } from "../data/siteData";

function ProjectsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow">Projects</p>
            <h1>Case studies that show how I help shape product direction and delivery confidence.</h1>
            <p className="page-intro">
              These examples show the type of startup and business engagements I typically support across product planning, technical matching, and commercial alignment.
            </p>
          </div>
          <div className="profile-card">
            <p className="profile-label">Project lens</p>
            <h2>Outcome-first thinking across launch, scale, and optimization.</h2>
            <p>
              Every engagement is framed around business value, delivery feasibility, and the fastest path to a practical release.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container detailed-case-grid">
          {siteData.caseStudies.map((study) => (
            <article className="detailed-case-card" key={study.slug}>
              <div className="detailed-case-media">
                <img src={study.image} alt={study.title} className="case-study-image" />
              </div>
              <div className="detailed-case-copy">
                <span className="meta">{study.category}</span>
                <h2>{study.title}</h2>
                <p>{study.overview}</p>
                <div className="case-study-section">
                  <h3>Challenge</h3>
                  <p>{study.challenge}</p>
                </div>
                <div className="case-study-section">
                  <h3>Approach</h3>
                  <p>{study.approach}</p>
                </div>
                <div className="case-study-section">
                  <h3>Outcome</h3>
                  <p>{study.outcome}</p>
                </div>
                <div className="chip-row">
                  {study.tags.map((tag) => (
                    <span className="chip" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block accent-band">
        <SectionHeading
          eyebrow="Delivery themes"
          title="The recurring patterns across strong product engagements."
          intro="Good outcomes usually come from strong scoping, realistic stack choices, and disciplined coordination between business and build teams."
        />
        <div className="container insight-grid">
          {siteData.insights.map((item) => (
            <article className="insight-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default ProjectsPage;
