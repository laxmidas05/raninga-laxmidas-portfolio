import SectionHeading from "../components/SectionHeading";
import { siteData } from "../data/siteData";

function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow">Contact</p>
            <h1>Let&apos;s discuss your product idea, team requirement, or growth challenge.</h1>
            <p className="page-intro">
              Reach out if you need help evaluating a new build, assembling the right technical capability, or pushing an existing product forward.
            </p>
          </div>
          <div className="profile-card">
            <p className="profile-label">Preferred conversations</p>
            <h2>Startup product strategy, execution planning, and delivery support.</h2>
            <p>
              Initial conversations work best when you can share your business stage, current blockers, and timeline.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container contact-grid">
          <div className="contact-panel">
            <article className="contact-method">
              <p className="eyebrow">Email</p>
              <h3>Send project details</h3>
              <p>Best for detailed conversations, business requirements, and initial context.</p>
              <a href={`mailto:${siteData.profile.email}`}>{siteData.profile.email}</a>
            </article>
            <article className="contact-method">
              <p className="eyebrow">WhatsApp</p>
              <h3>Fast initial discussion</h3>
              <p>Useful if you want to start quickly and move into a call after the first exchange.</p>
              <a href={siteData.profile.whatsapp} target="_blank" rel="noreferrer">
                {siteData.profile.phone}
              </a>
            </article>
            <article className="contact-method">
              <p className="eyebrow">LinkedIn</p>
              <h3>Professional connect</h3>
              <p>Good for ongoing relationship building, updates, and network-based introductions.</p>
              <a href={siteData.profile.linkedin} target="_blank" rel="noreferrer">
                View profile
              </a>
            </article>
          </div>

          <div className="content-card">
            <p className="eyebrow">What to include</p>
            <h2>Useful context for a first conversation.</h2>
            <ul className="clean-list">
              <li>Your product or business type</li>
              <li>What stage you are in right now</li>
              <li>The core challenge or opportunity</li>
              <li>Expected timeline and budget range</li>
              <li>Whether you need strategy, execution, or both</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-block accent-band">
        <SectionHeading
          eyebrow="FAQ"
          title="Common questions before an engagement starts."
          intro="Most first discussions focus on fit, delivery model, timeline, and whether the product direction is already clear enough to begin."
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
