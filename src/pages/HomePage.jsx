import { Link } from "react-router-dom";
import ActionButtons from "../components/ActionButtons";
import RotatingText from "../components/RotatingText";
import SectionHeading from "../components/SectionHeading";
import { primaryActions, siteData } from "../data/siteData";

function HomePage() {
  const featuredCases = siteData.caseStudies.slice(0, 2);
  const serviceHighlights = siteData.homeHighlights;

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
            <p className="panel-kicker">Business development executive</p>
            <h2>Turning qualified conversations into software service opportunities.</h2>
            <img
              src="/images/business-development-graphic.svg"
              alt="Modern business development dashboard showing pipeline, proposals, and client acquisition"
              className="hero-graphic"
            />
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
          eyebrow="IT lead generation and client acquisition"
          title="Business development support for software companies that need better qualified opportunities."
          intro="I support software and IT service teams with prospect qualification, business communication, proposal clarity, and the follow-up discipline needed to move serious clients toward the next step."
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
            <p className="eyebrow">Software sales case studies</p>
            <h2>Project conversations shaped through discovery, qualification, and proposal clarity.</h2>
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
          eyebrow="Business development results"
          title="Strong client conversations need clear requirements, value alignment, and timely follow-ups."
          intro="The work is usually a mix of prospect understanding, solution positioning, proposal support, relationship building, and clean communication between sales and delivery teams."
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
            <h2>Need business development support for your software services?</h2>
            <p>
              I can help qualify opportunities, support proposals, improve client communication, and move serious conversations toward delivery.
            </p>
          </div>
          <ActionButtons actions={primaryActions} />
        </div>
      </section>
    </>
  );
}

export default HomePage;
