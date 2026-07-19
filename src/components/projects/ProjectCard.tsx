import { Link } from "@/navigation";
import type { Project } from "@/types";
import { StatusBadge, Tag } from "@/components/ui";

interface Props {
  project: Project;
  headingLevel?: 2 | 3;
}

export const ProjectCard = ({ project, headingLevel = 3 }: Props) => {
  const Title = headingLevel === 2 ? "h2" : "h3";
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block border-2 border-line/20 bg-surface overflow-hidden cursor-pointer
        hover:border-brand hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard
        transition-all duration-150"
    >
      <div className="p-5 md:p-7">
        <div className="flex items-start justify-between gap-4 mb-3 md:mb-4">
          <div>
            <Title className="font-display font-bold uppercase text-fg text-xl md:text-3xl tracking-tight
              group-hover:text-brand transition-colors">
              {project.title}
            </Title>
            <div className="flex items-center gap-3 mt-1.5">
              <span aria-hidden="true" className="font-mono text-subtle text-[11px]">{project.year}</span>
              <StatusBadge status={project.status} />
            </div>
          </div>
          <span aria-hidden="true" className="font-display font-bold text-lg border-2 border-line/20 w-9 h-9
            flex items-center justify-center text-subtle shrink-0
            group-hover:bg-brand group-hover:text-on-accent group-hover:border-brand transition-colors">
            ↗
          </span>
        </div>

        <p className="font-mono text-muted text-xs leading-relaxed mb-4 md:mb-5">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>
    </Link>
  );
};
