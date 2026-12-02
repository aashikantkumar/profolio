import { Helmet, HelmetProvider } from "react-helmet-async";
import { useLoaderData, useRevalidator } from "react-router-dom";
import ArticleCard from "./ArticleCard";
import { getArticles } from "../../services/apiArticles";
import PageHeading from "../../components/PageHeading";
export default function Articles() {
  const { articles, failed } = useLoaderData();
  const revalidator = useRevalidator();
  return (
    <HelmetProvider>
      <Helmet>
        <title>Aashikant Kumar | Journal</title>
      </Helmet>
      <PageHeading
        eyebrow="04 / NOTES FROM THE JOURNEY"
        title="Things learned."
        accent="Thoughts shared."
        description="Notes, ideas, and discoveries from the world of building software. Recent writing from my Medium journal."
      />
      {articles.length ? (
        <div className="paper-grid">
          {articles.map((article) => (
            <ArticleCard key={article.id} {...article} />
          ))}
        </div>
      ) : (
        <section className="paper-empty">
          <p className="paper-eyebrow">THE JOURNAL</p>
          <h2>
            {failed
              ? "The journal is taking a moment."
              : "The next story is on its way."}
          </h2>
          <p>
            {failed
              ? "I couldn’t load the latest posts right now. You can try again or read them directly on Medium."
              : "No posts are available in the feed right now. You can visit my Medium profile for more."}
          </p>
          <div className="paper-actions">
            {failed && (
              <button
                className="paper-action secondary"
                disabled={revalidator.state === "loading"}
                onClick={() => revalidator.revalidate()}
              >
                {revalidator.state === "loading" ? "Loading…" : "Try again"}
              </button>
            )}
            <a
              className="paper-text-link"
              href="https://medium.com/@aashikantkumar2"
              target="_blank"
              rel="noreferrer"
            >
              Visit my Medium ↗
            </a>
          </div>
        </section>
      )}
    </HelmetProvider>
  );
}
// Route loaders are intentionally exported alongside their page.
// eslint-disable-next-line react-refresh/only-export-components
export async function loader() {
  try {
    return { articles: await getArticles(), failed: false };
  } catch {
    return { articles: [], failed: true };
  }
}
