import { Link } from "react-router-dom";
import ActionButtons from "../components/ActionButtons";
import { primaryActions, siteData } from "../data/siteData";

function HomePage() {
  const featuredCases = siteData.caseStudies.slice(0, 4);
  const galleryItems = siteData.caseStudies.slice(0, 6);
  const primaryServices = siteData.services.slice(0, 6);

  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{siteData.hero.eyebrow}</p>
            <h1>{siteData.hero.heading}</h1>
            <p className="hero-lead">{siteData.hero.summary}</p>
            <div className="hero-rotator" aria-label="Business development focus areas">
              {siteData.hero.rotatingFocus.map((item) => (
                <span className="rotating-text" key={item}>
                  {item}
                </span>
              ))}
            </div>
            <ActionButtons actions={primaryActions} />
          </div>

          <div className="hero-panel">
            <div className="hero-panel-top">
              <div>
                <span className="panel-kicker">Available for</span>
                <h2>Software sales pipeline support</h2>
              </div>
              <span className="status-pill">Remote</span>
            </div>
            <img
              className="hero-graphic"
              src="/images/business-development-graphic.svg"
              alt="Business development workflow illustration"
            />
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
        <div className="container split-heading">
          <div>
            <p className="eyebrow">Business development support</p>
            <h2>Focused help for prospecting, proposals, follow-ups, and software service sales.</h2>
          </div>
          <p className="section-intro">
            I support the commercial work that happens before a project becomes ready for delivery: identifying prospects, opening conversations, qualifying requirements, and keeping the pipeline organized.
          </p>
        </div>
        <div className="container feature-grid">
          {siteData.homeHighlights.map((item) => (
            <article className="service-card highlight-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block accent-band">
        <div className="container split-heading">
          <div>
            <p className="eyebrow">Sales channels</p>
            <h2>Lead generation coverage across bidding portals, LinkedIn, and outbound campaigns.</h2>
          </div>
          <Link className="text-link" to="/services">
            View services
          </Link>
        </div>
        <div className="container acquisition-grid">
          {siteData.acquisitionChannels.map((channel) => (
            <article className="channel-card" key={channel.title}>
              <span>{channel.title}</span>
              <p>{channel.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="container split-heading">
          <div>
            <p className="eyebrow">Featured work</p>
            <h2>Software opportunities shaped from early interest into clearer project conversations.</h2>
          </div>
          <Link className="text-link" to="/projects">
            All projects
          </Link>
        </div>
        <div className="container case-study-grid">
          {featuredCases.map((study) => (
            <Link className="case-study-card" to="/projects" key={study.slug}>
              <img src={study.image} alt={study.title} className="case-study-image" />
              <div>
                <span className="meta">{study.category}</span>
                <h3>{study.title}</h3>
                <p>{study.overview}</p>
                <div className="chip-row">
                  {study.tags.slice(0, 3).map((tag) => (
                    <span className="chip" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block accent-band">
        <div className="container split-heading">
          <div>
            <p className="eyebrow">Core services</p>
            <h2>Practical business development work for IT service growth.</h2>
          </div>
          <p className="section-intro">
            Services can be combined for full-time, part-time, dedicated, or contract support depending on your current sales process.
          </p>
        </div>
        <div className="container service-grid">
          {primaryServices.map((service, index) => (
            <article className="service-card" key={service.title}>
              <div className="card-index">{String(index + 1).padStart(2, "0")}</div>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="container split-heading">
          <div>
            <p className="eyebrow">Delivery areas</p>
            <h2>Technology opportunities I help position, qualify, and hand off.</h2>
          </div>
          <span className="section-note">Software, SaaS, AI, blockchain, data, cloud, and mobile opportunities.</span>
        </div>
        <div className="container gallery-grid">
          {galleryItems.map((item) => (
            <img src={item.image} alt={item.title} key={item.slug} />
          ))}
        </div>
      </section>
    </>
  );
}

export default HomePage;
