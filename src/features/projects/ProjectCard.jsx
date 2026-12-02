/* eslint-disable react/prop-types */
import Tag from "./Tag";
export default function ProjectCard({
  img,
  title,
  desc,
  tags,
  srcCode,
  demo,
  number,
}) {
  return (
    <article className="paper-project">
      <div className="paper-project-image">
        <img
          src={
            img || `${import.meta.env.BASE_URL}illustrations/ink-landscape.webp`
          }
          alt={img ? `${title} project preview` : "Ink landscape illustration"}
          loading="lazy"
        />
      </div>
      <div className="paper-project-body">
        <p className="paper-eyebrow">PROJECT / {number}</p>
        <h2>{title}</h2>
        <p>{desc}</p>
        <div className="paper-tags" style={{ marginTop: 18 }}>
          {tags.map((tag) => (
            <Tag key={tag} tagName={tag} />
          ))}
        </div>
        <div className="paper-project-links">
          {srcCode && (
            <a
              className="paper-text-link"
              href={srcCode}
              target="_blank"
              rel="noreferrer"
            >
              Source code ↗
            </a>
          )}
          {demo && (
            <a
              className="paper-text-link"
              href={demo}
              target="_blank"
              rel="noreferrer"
            >
              Visit project ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
