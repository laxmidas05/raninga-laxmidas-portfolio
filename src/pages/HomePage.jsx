import { Link } from "react-router-dom";
import ActionButtons from "../components/ActionButtons";
import RotatingText from "../components/RotatingText";
import SectionHeading from "../components/SectionHeading";
import { primaryActions, siteData } from "../data/siteData";

function HomePage() {
  const featuredCases = siteData.caseStudies.slice(0, 2);
  const serviceHighlights = siteData.services.slice(0, 3);

  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{siteData.hero.eyebrow}</p>
            <h1>{siteData.hero.heading}</h1>
            <p className="hero-lead">{siteData.hero.summary}</p>
            <div className="hero-rotator">
              <span className="label">Focus areas</span>
              <RotatingText items={siteData.hero.rotatingFocus} />
            </div>
            <ActionButtons actions={primaryActions} />
          </div>

          <aside className="hero-panel">
            <p className="panel-kicker">Positioning</p>
            <h2>Helping founders close the gap between idea, execution, and market traction.</h2>
            <div className="metric-grid">
              {siteData.metrics.map((metric) => (
                <div className="metric-card" key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="section-block">
        <SectionHeading
          eyebrow="Why clients reach out"
          title="A clear growth and delivery partner, not just another vendor contact."
          intro="I work across early-stage and scaling teams that need product clarity, the right technical direction, and reliable delivery support across web, mobile, SaaS, AI, and custom business platforms."
        />
        <div className="container feature-grid">
          {serviceHighlights.map((service, index) => (
            <article className="service-card" key={service.title}>
              <div className="card-index">{String(index + 1).padStart(2, "0")}</div>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block accent-band">
        <div className="container split-heading">
          <div>
            <p className="eyebrow">Featured case studies</p>
            <h2>Recent product directions and business problems I help shape.</h2>
          </div>
          <Link className="text-link" to="/projects">
            See all case studies
          </Link>
        </div>

        <div className="container case-study-grid">
          {featuredCases.map((study) => (
            <article className="case-study-card" key={study.slug}>
              <img src={study.image} alt={study.title} className="case-study-image" />
              <div className="case-study-copy">
                <span className="meta">{study.category}</span>
                <h3>{study.title}</h3>
                <p>{study.overview}</p>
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

      <section className="section-block">
        <SectionHeading
          eyebrow="Client perspective"
          title="Startup teams usually need speed, direction, and fewer expensive mistakes."
          intro="The work is usually a mix of business alignment, technical scoping, team coordination, and execution planning."
        />
        <div className="container testimonial-grid">
          {siteData.testimonials.map((item) => (
            <article className="testimonial-card" key={item.author + item.role}>
              <p>&quot;{item.quote}&quot;</p>
              <span className="testimonial-meta">
                {item.author} | {item.role}
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block cta-section">
        <div className="container cta-card">
          <div>
            <p className="eyebrow">Start a conversation</p>
            <h2>Need a stronger delivery engine for your next product move?</h2>
            <p>
              I can help shape the roadmap, organize the right build team, and move the project from discussion to execution.
            </p>
          </div>
          <ActionButtons actions={primaryActions} />
        </div>
      </section>
    </>
  );
}

export default HomePage;
