import SectionHeading from "../components/SectionHeading";
import { siteData } from "../data/siteData";

function ProjectsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow">Projects</p>
            <h1>Software sales case studies for IT business development and client acquisition.</h1>
            <p className="page-intro">
              These examples show the type of opportunities I help qualify, shape, and move from early client interest into clearer project discussions.
            </p>
          </div>
          <div className="profile-card">
            <p className="profile-label">Sales lens</p>
            <h2>Outcome-first thinking across lead qualification, proposal writing, and conversion.</h2>
            <p>
              Every opportunity is framed around client need, business value, delivery feasibility, and the next practical sales step.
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
          eyebrow="Business development themes"
          title="What improves lead quality, client communication, proposal clarity, and sales conversion."
          intro="Good opportunities usually come from relevant targeting, specific proposals, disciplined follow-ups, and close coordination between sales and delivery teams."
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
