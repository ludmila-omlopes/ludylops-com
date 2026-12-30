import Image from "next/image";
import type { Project } from "@/lib/projects";

type ProjectListProps = {
  projects: readonly Project[];
};

// Internal links and projects that live only on GitHub need no separate "open" link.
function projectLinks({ href, repo }: Project): Array<[string, string]> {
  const links: Array<[string, string]> = [];

  if (href.startsWith("https://github.com/")) {
    links.push(["Ver no GitHub", href]);
  } else if (href.startsWith("https://")) {
    links.push(["Abrir o site", href]);
  }

  if (repo) {
    links.push(["Ver o código", repo]);
  }

  return links;
}

export function ProjectList({ projects }: ProjectListProps) {
  return (
    <div className="project-list">
      {projects.map((project) => (
        <article className="project" key={project.title}>
          <div>
            <p className="project-kind">{project.kind}</p>
            <h2 className="project-title">{project.title}</h2>
          </div>
          <div className="project-body">
            <p className="project-summary">{project.summary}</p>
            {project.details ? (
              <ul className="project-details">
                {project.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            ) : null}
            <p className="project-links">
              {projectLinks(project).map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${label}: ${project.title}`}
                >
                  {label} <span aria-hidden>↗</span>
                </a>
              ))}
            </p>
          </div>
          {project.shots ? (
            <div className="project-shots">
              {project.shots.map(({ src, alt }) => (
                <Image
                  key={src}
                  src={src}
                  alt={alt}
                  width={1600}
                  height={1000}
                  sizes="(max-width: 620px) 100vw, 50vw"
                />
              ))}
            </div>
          ) : null}
        </article>
      ))}
    </div>
  );
}
