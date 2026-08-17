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
            <h1>About my business development experience in IT services.</h1>
            <p className="page-intro">
              I have 2+ years of experience as a BDE, working across inbound and outbound sales, LinkedIn Sales Navigator, Upwork, cold and warm email, referrals, proposals, vendor coordination, and client follow-ups.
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
            <h2>Turning outreach and inbound interest into qualified IT service opportunities.</h2>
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
          title="Recent work across prospecting, proposals, vendor coordination, and client relationship growth."
          intro="My work centers on prospect research, inbound lead handling, LinkedIn Sales Navigator, Upwork, email follow-ups, referral conversations, proposal support, and practical handoff into delivery."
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
            <h2>Hire BDE support for stronger lead generation, client acquisition, and sales coordination.</h2>
          </div>
          <ActionButtons actions={primaryActions} />
        </div>
      </section>
    </>
  );
}

export default AboutPage;
