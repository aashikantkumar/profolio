/* eslint-disable react/prop-types */
export default function ArticleCard({ url, image, title, desc }) {
  return (
    <a href={url} className="paper-article" target="_blank" rel="noreferrer">
      <img
        src={
          image || `${import.meta.env.BASE_URL}illustrations/ink-landscape.webp`
        }
        alt=""
        loading="lazy"
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = `${
            import.meta.env.BASE_URL
          }illustrations/ink-landscape.webp`;
        }}
      />
      <span className="paper-eyebrow">FROM MY MEDIUM JOURNAL</span>
      <h2>{title}</h2>
      <p>{desc}</p>
      <span className="paper-text-link">Read the story ↗</span>
    </a>
  );
}
