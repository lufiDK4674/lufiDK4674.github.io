import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProfessionalContent } from "@/data/professional";
type Project = ProfessionalContent["projects"][number];
export function ProjectCard({
  project,
}: {
  project: Project;
  compact?: boolean;
}) {
  const highlights: Record<string, { title: string; evidence: string; index: string }> = {
    "document-intelligence": { title: "Content Intelligence pipeline", evidence: "40% → 76% Codex-judged answer accuracy on the same approximately 100 queries.", index: "01" },
    "autofix-ai": { title: "Vulnerability remediation", evidence: "Generated patches and opened pull requests during testing.", index: "02" },
    "vidyavaani": { title: "VidyaVaani voice assistant", evidence: "Raspberry Pi 5 · Qwen 3B via API · ElevenLabs speech.", index: "03" },
  };
  const highlight = project.featured ? highlights[project.id] : undefined;
  return (
    <article
      id={`project-${project.id}`}
      className={`project-card${project.featured ? " is-featured" : " archive-project"}`}
    >
      <div className="project-card-copy">
        <div className="project-card-meta"><p className="project-category">{project.employer ? `${project.employer} · ${project.category}` : project.category}</p>{highlight && <span>{highlight.index} / 03</span>}</div>
        <h3>{highlight?.title ?? project.title}</h3>
        <p>{project.summary}</p>
        {highlight ? <p className="card-evidence">{highlight.evidence}</p> : <ul className="tag-list" aria-label={`${project.title} technologies`}>
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>}
        {project.achievement && (
          <p className="project-achievement">{project.achievement}</p>
        )}
      </div>
      <div className="project-card-actions">
        {project.route ? (
          <Link className="text-link" to={project.route}>
            Read case study<span className="sr-only"> for {project.title}</span>{" "}
            <ArrowRight aria-hidden="true" />
          </Link>
        ) : project.evidence.repository ? (
          <a
            className="text-link"
            href={project.evidence.repository}
            target="_blank"
            rel="noreferrer"
          >
            View repository <ArrowUpRight aria-hidden="true" />
            <span className="sr-only">
              {" "}
              for {project.title} (opens in a new tab)
            </span>
          </a>
        ) : (
          <span className="link-status">{project.evidence.accessNote}</span>
        )}
      </div>
    </article>
  );
}
