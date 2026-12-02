export default function ContactSocials() {
  const socials = [
    ["Email", "aashikantkumar2@gmail.com", "mailto:aashikantkumar2@gmail.com"],
    ["GitHub", "aashikantkumar", "https://github.com/aashikantkumar"],
    [
      "LinkedIn",
      "Aashikant Kumar",
      "https://www.linkedin.com/in/aashikant-kumar-89898627b/",
    ],
  ];
  return (
    <div>
      <p className="paper-eyebrow">FIND ME HERE</p>
      <h2 className="paper-section-heading" style={{ marginTop: 14 }}>
        A conversation is
        <br />
        <em>a good beginning.</em>
      </h2>
      <div className="paper-social-list">
        {socials.map(([label, value, href]) => (
          <a
            key={label}
            href={href}
            target={label === "Email" ? undefined : "_blank"}
            rel="noreferrer"
          >
            <small>{label}</small>
            <span>{value}</span>
            <b aria-hidden="true">↗</b>
          </a>
        ))}
      </div>
    </div>
  );
}
