import SectionHeading from "../components/SectionHeading";
import { siteData } from "../data/siteData";

function ProjectsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow">Projects</p>
            <h1>Software sales examples shaped through business development work.</h1>
            <p className="page-intro">
              These examples show the type of opportunities I help qualify, shape, and move from early client interest into clearer project, proposal, and delivery discussions.
            </p>
          </div>
          <div className="profile-card">
            <p className="profile-label">Sales lens</p>
            <h2>Outcome-first thinking across qualification, proposal writing, conversion, and vendor coordination.</h2>
            <p>
              Every opportunity is framed around client need, business value, delivery feasibility, and the next practical sales step.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container project-list light-project-list">
          {siteData.caseStudies.map((study, index) => (
            <article className="project-row" key={study.slug}>
              <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <span className="meta">{study.category}</span>
                <h3>{study.title}</h3>
                <p>{study.overview}</p>
                <div className="project-points">
                  <p>
                    <strong>Challenge:</strong> {study.challenge}
                  </p>
                  <p>
                    <strong>Approach:</strong> {study.approach}
                  </p>
                  <p>
                    <strong>Outcome:</strong> {study.outcome}
                  </p>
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
          eyebrow="Business development themes"
          title="What improves lead quality, client communication, proposal clarity, and sales conversion."
          intro="Good opportunities usually come from relevant targeting, specific proposals, disciplined follow-ups, and close coordination between sales, vendors, and delivery teams."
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
