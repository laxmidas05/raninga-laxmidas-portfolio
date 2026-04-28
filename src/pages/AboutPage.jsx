import ActionButtons from "../components/ActionButtons";
import SectionHeading from "../components/SectionHeading";
import { primaryActions, siteData } from "../data/siteData";

function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow">About</p>
            <h1>Commercial clarity for product teams that need to move faster.</h1>
            <p className="page-intro">
              I work with startups and growth-stage businesses that want sharper technical planning, stronger execution partners,
              and a more reliable route from concept to launch.
            </p>
          </div>
          <div className="profile-card">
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
          <article className="content-card">
            <p className="eyebrow">Story</p>
            <h2>The goal is to remove friction between business ambition and product delivery.</h2>
            <div className="stacked-copy">
              {siteData.aboutStory.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
          <aside className="content-card">
            <p className="eyebrow">Core strengths</p>
            <h2>What I usually bring into an engagement.</h2>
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
          eyebrow="Experience"
          title="Recent timeline and operating focus."
          intro="My work centers on aligning founders, scoping the right solution, and ensuring the execution team matches the product need."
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
            <h2>If you need product, hiring, and technology conversations to be more practical, let&apos;s talk.</h2>
          </div>
          <ActionButtons actions={primaryActions} />
        </div>
      </section>
    </>
  );
}

export default AboutPage;
