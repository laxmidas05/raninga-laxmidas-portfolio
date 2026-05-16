import { Link } from "react-router-dom";
import ActionButtons from "../components/ActionButtons";
import { primaryActions, siteData } from "../data/siteData";

function HomePage() {
  const featuredCases = siteData.caseStudies.slice(0, 3);
  const coreServices = siteData.services.slice(0, 6);
  const skillItems = siteData.resumeSkillGroups.flatMap((group) => group.items).slice(0, 18);
  const channelItems = siteData.acquisitionChannels.slice(0, 6);

  return (
    <>
      <section className="hero-section executive-hero">
        <div className="container executive-grid">
          <div className="executive-copy">
            <p className="eyebrow">Business Development Executive</p>
            <h1>{siteData.profile.name}</h1>
            <p className="role-line">{siteData.profile.role}</p>
            <p className="hero-lead">{siteData.professionalSummary}</p>
            <ActionButtons actions={primaryActions} />
          </div>

          <aside className="executive-card" aria-label="Professional profile overview">
            <div className="profile-identity">
              <div className="profile-photo-frame">
                <span>LR</span>
              </div>
              <div>
                <p>Available for</p>
                <h2>IT sales pipeline support</h2>
              </div>
            </div>

            <div className="pipeline-summary">
              {siteData.process.map((step) => (
                <div className="pipeline-step" key={step.title}>
                  <span>{step.title}</span>
                  <strong>{step.summary}</strong>
                </div>
              ))}
            </div>

            <div className="executive-metrics">
              {siteData.metrics.map((metric) => (
                <article key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </article>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="section-block about-strip">
        <div className="container section-title-row">
          <div>
            <p className="eyebrow">About Me</p>
            <h2>Business development support for software companies that need qualified pipeline, clear proposals, and consistent follow-up.</h2>
          </div>
          <Link className="text-link" to="/about">
            More about me
          </Link>
        </div>
        <div className="container about-layout">
          <div className="about-card-large">
            {siteData.aboutStory.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="stat-wall">
            {siteData.metrics.map((metric) => (
              <article className="stat-tile" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container section-title-row">
          <div>
            <p className="eyebrow">Work History</p>
            <h2>Sales work organized around research, outreach, qualification, proposals, and client communication.</h2>
          </div>
        </div>
        <div className="container work-ladder">
          {siteData.workHistory.map((item, index) => (
            <article className="ladder-item" key={item.role + item.period}>
              <div className="ladder-number">{String(index + 1).padStart(2, "0")}</div>
              <div className="ladder-copy">
                <span>{item.period}</span>
                <h3>{item.role}</h3>
                <strong>{item.company}</strong>
                <ul className="clean-list">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block solid-band">
        <div className="container section-title-row">
          <div>
            <p className="eyebrow">Featured Work</p>
            <h2>Software opportunities shaped from early interest into clearer project conversations.</h2>
          </div>
          <Link className="text-link" to="/projects">
            View all work
          </Link>
        </div>
        <div className="container feature-showcase">
          {featuredCases.map((study) => (
            <Link className="showcase-card" to="/projects" key={study.slug}>
              <img src={study.image} alt={study.title} />
              <span>{study.category}</span>
              <h3>{study.title}</h3>
              <p>{study.overview}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="container section-title-row">
          <div>
            <p className="eyebrow">Skills</p>
            <h2>Business development strengths across lead generation, outreach, proposal writing, and software sales.</h2>
          </div>
        </div>
        <div className="container skill-cloud">
          {skillItems.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="section-block service-wall-section">
        <div className="container section-title-row">
          <div>
            <p className="eyebrow">What I Can Do</p>
            <h2>Commercial support for the work that happens before a project is ready for delivery.</h2>
          </div>
          <Link className="text-link" to="/services">
            Services
          </Link>
        </div>
        <div className="container service-wall">
          {coreServices.map((service, index) => (
            <article className="service-slab" key={service.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="container channel-marquee">
          {channelItems.map((channel) => (
            <article key={channel.title}>
              <strong>{channel.title}</strong>
              <span>{channel.summary}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block contact-panel-section">
        <div className="container contact-cta-panel">
          <div>
            <p className="eyebrow">Hire Me</p>
            <h2>Need stronger lead generation, proposal writing, or client follow-up support?</h2>
            <p>
              I can support full-time, part-time, dedicated, or contract business development work for IT services and software sales.
            </p>
          </div>
          <ActionButtons actions={primaryActions} />
        </div>
      </section>
    </>
  );
}

export default HomePage;
