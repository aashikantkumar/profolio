/* eslint-disable react/prop-types */
export default function RepoCard({ name, desc, url, homepage }) {
  return (
    <article className="paper-repo">
      <span className="paper-eyebrow">FROM THE CODEBOOK</span>
      <h3>{name}</h3>
      <p>{desc || "An experiment from my GitHub workspace."}</p>
      <div className="paper-project-links">
        <a
          className="paper-text-link"
          href={url}
          target="_blank"
          rel="noreferrer"
        >
          Repository ↗
        </a>
        {homepage && (
          <a
            className="paper-text-link"
            href={homepage}
            target="_blank"
            rel="noreferrer"
          >
            Visit project ↗
          </a>
        )}
      </div>
    </article>
  );
}
