import ProjectCard from "./ProjectCard";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { project } from "./project";
import PageHeading from "../../components/PageHeading";
export default function Projects() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>Aashikant Kumar | Selected Work</title>
      </Helmet>
      <PageHeading
        eyebrow="02 / SELECTED WORK"
        title="Ideas, brought"
        accent="to life."
        description="A collection of things I’ve built and contributed to. Different challenges, different tools, the same curiosity."
      />
      <div className="paper-grid">
        {project.map((p, i) => (
          <ProjectCard
            key={p.title}
            title={p.title}
            desc={p.description}
            img={p.image}
            srcCode={p.sourceCode}
            demo={p.demo}
            tags={p.tags}
            number={String(i + 1).padStart(2, "0")}
          />
        ))}
      </div>
    </HelmetProvider>
  );
}
