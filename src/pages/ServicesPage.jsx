import ActionButtons from "../components/ActionButtons";
import SectionHeading from "../components/SectionHeading";
import { primaryActions, siteData } from "../data/siteData";

function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow">Services</p>
            <h1>IT business development services for lead generation, bidding, and software sales.</h1>
            <p className="page-intro">
              I support lead generation, bidding portal activity, LinkedIn outreach, campaign follow-ups, proposals, and client communication for companies selling digital solutions.
            </p>
          </div>
          <div className="profile-card">
            <p className="profile-label">Sales channels</p>
            <h2>Flexible business development support across portals, outreach, and campaign pipelines.</h2>
            <p>
              Research, proposal writing, follow-ups, qualification, and commercial coordination built around your target market.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block">
        <SectionHeading
          eyebrow="Bidding portal and outreach services"
          title="Upwork, Fiverr, PPH, Guru, LinkedIn outreach, and campaign support for software companies."
          intro="Each channel is managed with targeted research, relevant messaging, consistent follow-ups, and clear tracking so activity can become real pipeline."
        />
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
        <SectionHeading
          eyebrow="Software services I support"
          title="Business development for web, mobile, SaaS, AI, blockchain, cloud, and custom software services."
          intro="These are the development tracks I help clients discuss, scope, and connect with the right execution setup."
        />
        <div className="container service-grid">
          {siteData.workWithServices.map((service, index) => (
            <article className="service-card" key={service.title}>
              <div className="card-index">{String(index + 1).padStart(2, "0")}</div>
              <h3>{service.title}</h3>
              <div className="chip-row service-chip-row">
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

      <section className="section-block accent-band">
        <SectionHeading
          eyebrow="IT sales support services"
          title="Lead generation, client acquisition, proposal writing, CRM follow-ups, and B2B software sales support."
          intro="I help find the right opportunities, shape the message, support business conversations, and connect qualified requirements with the right delivery direction."
        />
        <div className="container service-grid">
          {siteData.services.map((service, index) => (
            <article className="service-card" key={service.title}>
              <div className="card-index">{String(index + 1).padStart(2, "0")}</div>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <SectionHeading
          eyebrow="Business development process"
          title="A lean sales process for research, outreach, qualification, and conversion."
          intro="The objective is to find relevant prospects, start useful conversations, qualify the fit, and move serious opportunities toward proposals and delivery handoff."
        />
        <div className="container process-grid">
          {siteData.process.map((step, index) => (
            <article className="process-card" key={step.title}>
              <div className="card-index">{index + 1}</div>
              <h3>{step.title}</h3>
              <p>{step.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="container cta-card">
          <div>
            <p className="eyebrow">Need a custom setup?</p>
            <h2>Combine bidding portal management, LinkedIn outreach, campaigns, and long-term sales pipeline support.</h2>
          </div>
          <ActionButtons actions={primaryActions} />
        </div>
      </section>
    </>
  );
}

export default ServicesPage;
