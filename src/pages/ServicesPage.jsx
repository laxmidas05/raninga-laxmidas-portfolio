import ActionButtons from "../components/ActionButtons";
import { primaryActions, siteData } from "../data/siteData";

function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-grid compact-hero">
          <div>
            <p className="eyebrow">Services</p>
            <h1>Business development services for IT lead generation, outreach, and deal closure.</h1>
            <p className="page-intro">
              I support inbound lead handling, outbound prospecting, LinkedIn Sales Navigator outreach, Upwork bidding, cold and warm email, referrals, proposals, client follow-ups, and vendor coordination.
            </p>
          </div>
          <aside className="hero-panel">
            <p className="panel-label">Sales channels</p>
            <h2>Flexible support across outreach, bidding, email, referrals, and inbound leads.</h2>
            <div className="chip-row">
              {siteData.acquisitionChannels.map((channel) => (
                <span className="chip" key={channel.title}>
                  {channel.title}
                </span>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="section-block muted-section">
        <div className="container services-catalog-stack">
          <div className="service-page-map" aria-label="Services page sections">
            <a className="service-map-card" href="#services-work-with">
              <span className="category-number">01</span>
              <div>
                <p className="eyebrow">Services I work with</p>
                <h2>Technology service tracks</h2>
                <p>Software and product categories I can discuss, position, and support during client conversations.</p>
              </div>
            </a>

            <a className="service-map-card" href="#services-provide">
              <span className="category-number">02</span>
              <div>
                <p className="eyebrow">Services I provide</p>
                <h2>Business development support</h2>
                <p>Inbound, outbound, proposal, follow-up, closing, and vendor coordination support.</p>
              </div>
            </a>
          </div>

          <section className="service-detail-section" id="services-work-with">
            <div className="service-detail-header">
              <div>
                <p className="eyebrow">Services I work with</p>
                <h2>Technology and product services I can position, discuss, and support in sales conversations.</h2>
              </div>
              <p>
                These are the solution areas I help clients understand, scope, compare, and move toward the right
                delivery setup.
              </p>
            </div>

            <div className="service-work-grid">
              {siteData.workWithServices.map((service, index) => (
                <article className="service-work-card" key={service.title}>
                  <div className="service-card-topline">
                    <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
                    <h3>{service.title}</h3>
                  </div>
                  <div className="service-chip-list">
                    {service.items.map((item) => (
                      <span className="chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="service-detail-section" id="services-provide">
            <div className="service-detail-header">
              <div>
                <p className="eyebrow">Services I provide</p>
                <h2>Business development, outreach, proposal, client acquisition, and vendor management support.</h2>
              </div>
              <p>
                I manage the activity needed before and during sales conversations, from finding opportunities to
                keeping client replies, follow-ups, vendor details, and proposals clear.
              </p>
            </div>

            <div className="service-provide-list">
              {siteData.services.map((service, index) => (
                <article className="service-provide-row" key={service.title}>
                  <div className="service-card-topline">
                    <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
                    <h3>{service.title}</h3>
                  </div>
                  <p>{service.summary}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>

      <section className="section-block">
        <div className="container contact-cta">
          <div>
            <p className="eyebrow">Need a custom setup?</p>
            <h2>Combine LinkedIn Sales Navigator, Upwork, email outreach, referrals, inbound lead handling, and vendor coordination.</h2>
          </div>
          <ActionButtons actions={primaryActions} />
        </div>
      </section>
    </>
  );
}

export default ServicesPage;
