import ActionButtons from "../components/ActionButtons";
import SectionHeading from "../components/SectionHeading";
import { primaryActions, siteData } from "../data/siteData";

function AboutPage() {
  return (
    <>
      <section className="page-hero about-hero">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow">About</p>
            <h1>About my IT business development and software sales experience.</h1>
            <p className="page-intro">
              I help software businesses create better sales conversations through bidding portals, LinkedIn outreach, campaigns, proposal writing, and qualified client follow-ups.
            </p>
          </div>
          <div className="profile-card about-profile">
            <p className="profile-label">Current role</p>
            <h2>{siteData.profile.name}</h2>
            <p>
              {siteData.profile.role} | {siteData.profile.location}
            </p>
            <div className="mini-metrics">
              {siteData.metrics.map((metric) => (
                <div className="metric-card" key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container two-column">
          <article className="content-card about-card">
            <p className="eyebrow">Story</p>
            <h2>Turning lead generation activity into qualified software service opportunities.</h2>
            <div className="stacked-copy">
              {siteData.aboutStory.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
          <aside className="content-card about-card">
            <p className="eyebrow">Core strengths</p>
            <h2>Business development executive skills for IT service growth.</h2>
            <div className="tag-list">
              {siteData.expertise.map((item) => (
                <span className="tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="section-block accent-band">
        <SectionHeading
          eyebrow="Business development experience"
          title="Recent work across prospecting, proposals, sales follow-ups, and client relationship growth."
          intro="My work centers on prospect research, bidding portal activity, LinkedIn outreach, campaign follow-ups, proposal support, and practical handoff into delivery conversations."
        />
        <div className="container timeline">
          {siteData.timeline.map((item) => (
            <article className="timeline-item" key={item.year + item.title}>
              <div className="timeline-year">{item.year}</div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="container cta-card">
          <div>
            <p className="eyebrow">Next step</p>
            <h2>Hire IT business development support for stronger lead generation and client conversations.</h2>
          </div>
          <ActionButtons actions={primaryActions} />
        </div>
      </section>
    </>
  );
}

export default AboutPage;
