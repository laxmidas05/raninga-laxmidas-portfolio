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
            <h1>Support across strategy, product scoping, team alignment, and solution delivery.</h1>
            <p className="page-intro">
              From early discovery to execution handoff, I help founders and business teams choose the right technical route and the right people to build it.
            </p>
          </div>
          <div className="profile-card">
            <p className="profile-label">Engagement model</p>
            <h2>Flexible support for startup and growth-stage teams.</h2>
            <p>
              Shortlisting, solution planning, delivery oversight, and commercial coordination built around your stage and priorities.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block">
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

      <section className="section-block accent-band">
        <SectionHeading
          eyebrow="How I work"
          title="A lean process built for speed and decision quality."
          intro="The objective is to clarify the requirement quickly, reduce ambiguity, and move into structured execution with the right build path."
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
            <h2>Services can be combined around one product build or long-term business support.</h2>
          </div>
          <ActionButtons actions={primaryActions} />
        </div>
      </section>
    </>
  );
}

export default ServicesPage;
