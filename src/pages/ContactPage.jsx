import SectionHeading from "../components/SectionHeading";
import { siteData } from "../data/siteData";

function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow">Contact</p>
            <h1>Hire a Business Development Executive for IT services sales.</h1>
            <p className="page-intro">
              Reach out if you need support with inbound leads, outbound prospecting, LinkedIn Sales Navigator, Upwork, cold or warm email, referrals, proposal follow-ups, or vendor coordination.
            </p>
          </div>
          <div className="profile-card">
            <p className="profile-label">Best fit</p>
            <h2>Software companies, agencies, startups, and digital service teams that need stronger client acquisition support.</h2>
            <p>
              Initial conversations work best when you can share your service focus, current sales challenge, expected support model, and growth goals.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container contact-grid">
          <div className="contact-panel">
            <article className="contact-method">
              <p className="eyebrow">Email</p>
              <h3>Email for IT business development support</h3>
              <p>Best for service details, proposal needs, sales process challenges, vendor coordination, and engagement requirements.</p>
              <a href={`mailto:${siteData.profile.email}`}>{siteData.profile.email}</a>
            </article>
            <article className="contact-method">
              <p className="eyebrow">WhatsApp</p>
              <h3>WhatsApp for quick sales support discussions</h3>
              <p>Useful if you want to quickly discuss lead handling, client replies, proposals, follow-ups, or vendor details.</p>
              <a href={siteData.profile.whatsapp} target="_blank" rel="noreferrer">
                {siteData.profile.phone}
              </a>
            </article>
            <article className="contact-method">
              <p className="eyebrow">LinkedIn</p>
              <h3>LinkedIn for professional business development networking</h3>
              <p>Good for professional networking, relationship building, updates, and business introductions.</p>
              <a href={siteData.profile.linkedin} target="_blank" rel="noreferrer">
                View profile
              </a>
            </article>
          </div>

          <div className="contact-panel">
            <article className="content-card">
              <p className="eyebrow">Engagement model</p>
              <h2>Hire me as a BDE based on your support model.</h2>
              <div className="chip-row service-chip-row">
                {siteData.engagementModels.map((model) => (
                  <span className="chip" key={model}>
                    {model}
                  </span>
                ))}
              </div>
            </article>

            <article className="content-card">
              <p className="eyebrow">What to include</p>
              <h2>Useful business development context for a first conversation.</h2>
              <ul className="clean-list">
                <li>Your company type and services you sell</li>
                <li>Target industries or ideal client profiles</li>
                <li>Current lead generation or sales process challenge</li>
                <li>Current channels, including LinkedIn, Upwork, email, referrals, or inbound leads</li>
                <li>Proposal, client reply, or follow-up support needed</li>
                <li>Expected support model and timeline</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section-block accent-band">
        <SectionHeading
          eyebrow="Business development FAQ"
          title="Questions before hiring IT business development support."
          intro="Most first discussions focus on service fit, sales process, proposal needs, follow-up workflow, support model, and growth goals."
        />
        <div className="container faq-list">
          {siteData.faq.map((item) => (
            <article className="faq-item" key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default ContactPage;
