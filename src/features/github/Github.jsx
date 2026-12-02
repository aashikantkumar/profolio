import RepoCard from "./RepoCard";
import ActivityCalendar from "react-github-calendar";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { useLoaderData, useRevalidator } from "react-router-dom";
import { getUser } from "../../services/apiGithub";
import PageHeading from "../../components/PageHeading";
const contributionColors = [
  "#e4dccb",
  "#c7b49a",
  "#b58b69",
  "#97654b",
  "#754431",
];
export default function Github() {
  const data = useLoaderData();
  const revalidator = useRevalidator();
  const [user, repos] = data || [null, []];
  const featured = repos.filter((repo) => repo.stargazers_count > 0);
  return (
    <HelmetProvider>
      <Helmet>
        <title>Aashikant Kumar | Code & Contributions</title>
      </Helmet>
      <PageHeading
        eyebrow="05 / BEHIND THE SCENES"
        title="A little code,"
        accent="every day."
        description="Experiments, repositories, and the small steps that add up. A look at my work on GitHub."
      />
      {user ? (
        <>
          <section className="paper-github-profile">
            <img src={user.avatar_url} alt="" width="70" height="70" />
            <div>
              <h2>{user.login}</h2>
              <p>
                {user.public_repos} public repositories
                {user.bio ? ` · ${user.bio}` : ""}
              </p>
            </div>
            <a
              className="paper-text-link"
              href={user.html_url}
              target="_blank"
              rel="noreferrer"
            >
              View profile ↗
            </a>
          </section>
          <div className="paper-grid">
            {featured.map((repo) => (
              <RepoCard
                key={repo.id}
                name={repo.name}
                desc={repo.description}
                url={repo.html_url}
                homepage={repo.homepage}
              />
            ))}
          </div>
          {!featured.length && (
            <p className="paper-lead">
              Explore my repositories directly on GitHub to see what I’m
              building.
            </p>
          )}
          <section className="paper-calendar">
            <h2 className="paper-section-heading">
              The practice of showing up.
            </h2>
            <div>
              <ActivityCalendar
                username="aashikantkumar"
                fontSize={13}
                theme={{ light: contributionColors, dark: contributionColors }}
                hideColorLegend
              />
            </div>
            <a
              className="paper-text-link"
              style={{ marginTop: 20 }}
              href="https://github.com/aashikantkumar"
              target="_blank"
              rel="noreferrer"
            >
              View contributions on GitHub ↗
            </a>
          </section>
        </>
      ) : (
        <section className="paper-empty">
          <p className="paper-eyebrow">A SMALL INTERRUPTION</p>
          <h2>The code is still there.</h2>
          <p>
            GitHub’s data couldn’t be loaded right now. You can retry, or
            explore my repositories directly.
          </p>
          <div className="paper-actions">
            <button
              className="paper-action secondary"
              onClick={() => revalidator.revalidate()}
              disabled={revalidator.state === "loading"}
            >
              {revalidator.state === "loading" ? "Loading…" : "Try again"}
            </button>
            <a
              className="paper-text-link"
              href="https://github.com/aashikantkumar"
              target="_blank"
              rel="noreferrer"
            >
              Open GitHub ↗
            </a>
          </div>
        </section>
      )}
    </HelmetProvider>
  );
}
// eslint-disable-next-line react-refresh/only-export-components
export async function loader() {
  return await getUser();
}
