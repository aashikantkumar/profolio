import { Link } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import PageHeading from "../../components/PageHeading";
const disciplines = [
  [
    "01",
    "AI Agents",
    "Exploring agents that use tools, work with context, and help solve real problems.",
  ],
  [
    "02",
    "Agentic Workflows",
    "Connecting planning, memory, and action into thoughtful, useful systems.",
  ],
  [
    "03",
    "Full Stack Apps",
    "Bringing interfaces, APIs, and databases together into complete web experiences.",
  ],
];
export default function Home() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>Aashikant Kumar | AI Agents & Full Stack Developer</title>
        <meta
          name="description"
          content="A developer’s sketchbook: AI agents, agentic workflows, and full stack applications by Aashikant Kumar."
        />
      </Helmet>
      <div id="portfolio-profile" tabIndex={-1}>
        <div className="paper-home-intro">
          <div>
            <PageHeading
              eyebrow="01 / A DEVELOPER’S SKETCHBOOK"
              title="Built with curiosity."
              accent="Made for people."
              description="I’m Aashikant, a student and developer exploring AI agents, agentic workflows, and the web. This is where my ideas become things you can use."
            />
            <div className="paper-actions">
              <Link className="paper-action" to="/projects">
                Explore my work <span aria-hidden="true">↗</span>
              </Link>
              <Link className="paper-text-link" to="/about">
                Meet the person behind it <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <img
            className="paper-home-art"
            src={`${import.meta.env.BASE_URL}illustrations/ink-student.webp`}
            alt="Ink illustration of a student building with a laptop"
          />
        </div>
        <div className="paper-discipline-grid">
          {disciplines.map(([number, title, description]) => (
            <article className="paper-discipline" key={number}>
              <span>FIELD NOTE / {number}</span>
              <h2>{title}</h2>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <p className="paper-home-note">
          ALWAYS LEARNING. ALWAYS BUILDING. ALWAYS ASKING “WHAT IF?”
        </p>
      </div>
    </HelmetProvider>
  );
}
