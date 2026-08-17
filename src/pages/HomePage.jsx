import ActionButtons from "../components/ActionButtons";
import { primaryActions, siteData } from "../data/siteData";

function HomePage() {
  const featuredServices = siteData.services.slice(0, 6);
  const featuredProjects = siteData.caseStudies.slice(0, 4);
  const technologyTracks = siteData.workWithServices.slice(0, 8);

  return (
    <>
      <section className="hero-section" id="top">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{siteData.hero.eyebrow}</p>
            <h1>{siteData.hero.heading}</h1>
            <p className="hero-lead">{siteData.hero.summary}</p>
            <ActionButtons actions={primaryActions} />
          </div>

          <aside className="hero-panel" aria-label="Portfolio snapshot">
            <p className="panel-label">Professional summary</p>
            <h2>{siteData.profile.name}</h2>
            <p>{siteData.professionalSummary}</p>
            <dl className="snapshot-list">
              {siteData.profileSnapshot.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="metric-band" aria-label="Key business development metrics">
        <div className="container metric-grid">
          {siteData.metrics.map((metric) => (
            <article className="metric-card" key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block proof-section" aria-label="Business development highlights">
        <div className="container proof-grid">
          <div>
            <p className="eyebrow">Highlights</p>
            <h2>Practical BDE experience across outreach, closing, and vendor coordination.</h2>
          </div>
          <div className="proof-list">
            {siteData.accomplishments.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block" id="about">
        <div className="container about-grid">
          <div>
            <p className="eyebrow">About</p>
            <h2>Business development support for IT teams that need stronger sales execution.</h2>
          </div>
          <div className="copy-stack">
            {siteData.aboutStory.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block muted-section" id="services">
        <div className="container section-heading">
          <p className="eyebrow">Services</p>
          <h2>Services I provide.</h2>
          <p>
            Focused BDE support across inbound leads, outbound prospecting, LinkedIn Sales Navigator, Upwork,
            email outreach, referrals, proposals, and vendor coordination.
          </p>
        </div>

        <div className="container card-grid">
          {featuredServices.map((service, index) => (
            <article className="service-card" key={service.title}>
              <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="container section-heading">
          <p className="eyebrow">Technology tracks</p>
          <h2>Software service areas I can position in client conversations.</h2>
          <p>
            I help connect business requirements with practical service categories before proposal and delivery
            discussions move forward.
          </p>
        </div>

        <div className="container track-grid">
          {technologyTracks.map((service) => (
            <article className="track-card" key={service.title}>
              <h3>{service.title}</h3>
              <div className="chip-row">
                {service.items.slice(0, 4).map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block dark-section" id="projects">
        <div className="container section-heading">
          <p className="eyebrow">Projects</p>
          <h2>Project conversations shaped around client need, scope, and conversion.</h2>
          <p>
            Examples of the type of software opportunities I can qualify, position, and move from early interest
            into clearer commercial and delivery discussions.
          </p>
        </div>

        <div className="container project-list">
          {featuredProjects.map((study, index) => (
            <article className="project-row" key={study.slug}>
              <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p className="meta">{study.category}</p>
                <h3>{study.title}</h3>
                <p>{study.overview}</p>
                <div className="project-points">
                  <p>
                    <strong>Approach:</strong> {study.approach}
                  </p>
                  <p>
                    <strong>Outcome:</strong> {study.outcome}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" id="contact">
        <div className="container contact-cta">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Need BDE support for IT services, startup sales, or client acquisition?</h2>
            <p>
              Reach out through LinkedIn, email, or WhatsApp to discuss inbound lead handling, outbound outreach,
              Upwork support, proposal follow-ups, or vendor coordination.
            </p>
          </div>
          <ActionButtons actions={primaryActions} />
        </div>
      </section>
    </>
  );
}

export default HomePage;
