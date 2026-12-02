import { Helmet, HelmetProvider } from "react-helmet-async";
import { Link } from "react-router-dom";
import PageHeading from "../../components/PageHeading";
import portrait from "../../assets/images/image1.jpeg";
export default function About() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>Aashikant Kumar | About</title>
      </Helmet>
      <div className="paper-about-intro">
        <div>
          <PageHeading
            eyebrow="03 / THE PERSON BEHIND THE PIXELS"
            title="A curious mind,"
            accent="a builder at heart."
            description="I’m Aashikant Kumar, a Software Development Intern and CS & Business Systems student at IEM. I’m drawn to the space where thoughtful design, useful software, and intelligent systems meet."
          />
          <div className="paper-actions">
            <a
              className="paper-action"
              href="https://drive.google.com/file/d/1NFxQw2O0I8NRsvIwPWTeXNsytA9dabEu/view?usp=drive_link"
              target="_blank"
              rel="noreferrer"
            >
              View my résumé ↗
            </a>
            <Link className="paper-text-link" to="/contact">
              Say hello →
            </Link>
          </div>
        </div>
        <figure className="paper-portrait">
          <img src={portrait} alt="Aashikant Kumar" />
          <figcaption>AASHIKANT / ALWAYS A WORK IN PROGRESS</figcaption>
        </figure>
      </div>
      <div className="paper-about-columns">
        <section className="paper-prose">
          <p className="paper-eyebrow">MY APPROACH</p>
          <h2 className="paper-section-heading">
            Thoughtful by design.
            <br />
            <em>Practical by nature.</em>
          </h2>
          <p>
            I enjoy building web applications that bring clear interfaces and
            dependable application logic together. My work spans frontend
            development with React and TypeScript, alongside backend
            technologies including Node.js and Spring Boot.
          </p>
          <p>
            My background in Business Systems keeps me interested in the problem
            behind the feature: who it helps, how it works, and what makes it
            useful.
          </p>
        </section>
        <section className="paper-prose">
          <p className="paper-eyebrow">WHAT I’M EXPLORING</p>
          <h2 className="paper-section-heading">
            The next page
            <br />
            <em>is still being written.</em>
          </h2>
          <p>
            AI agents, agentic workflows, and the ways software can plan, use
            tools, and work with context. I’m also exploring machine learning
            and DevOps while continuing to build full stack applications.
          </p>
          <div className="paper-skills">
            {[
              "React",
              "TypeScript",
              "JavaScript",
              "Java",
              "Python",
              "Node.js",
              "Spring Boot",
              "PostgreSQL",
              "MySQL",
              "MongoDB",
            ].map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>
      </div>
    </HelmetProvider>
  );
}
