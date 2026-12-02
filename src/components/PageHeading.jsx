/* eslint-disable react/prop-types */
export default function PageHeading({ eyebrow, title, accent, description }) {
  return (
    <header className="paper-page-heading">
      <p className="paper-eyebrow">{eyebrow}</p>
      <h1>
        {title} {accent && <em>{accent}</em>}
      </h1>
      {description && <p className="paper-lead">{description}</p>}
    </header>
  );
}
