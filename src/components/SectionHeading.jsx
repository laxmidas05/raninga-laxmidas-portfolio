function SectionHeading({ eyebrow, title, intro, link }) {
  return (
    <div className="container split-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {link ? (
        <a className="text-link" href={link.href}>
          {link.label}
        </a>
      ) : (
        <p className="section-intro">{intro}</p>
      )}
    </div>
  );
}

export default SectionHeading;
