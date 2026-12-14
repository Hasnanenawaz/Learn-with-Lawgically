import { ArrowUpRight } from "lucide-react";

import type { Project } from "@/lib/site";

export function WorkRow({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative grid items-center gap-3 overflow-hidden border-t border-navy/15 py-8 sm:grid-cols-12 sm:gap-6 sm:py-10"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-bottom scale-y-0 bg-navy transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
      />

      <span className="relative font-mono text-xs text-ink/60 transition-colors group-hover:text-brass sm:col-span-1 sm:pl-4">
        {String(index + 1).padStart(2, "0")}
      </span>

      <span className="relative font-serif text-3xl tracking-tight text-navy transition-[color,transform] duration-500 group-hover:translate-x-2 group-hover:text-paper sm:col-span-5 sm:text-5xl">
        {project.name}
      </span>

      <span className="relative font-mono text-sm text-ink/70 transition-colors group-hover:text-brass-light sm:col-span-3">
        {project.domain}
      </span>

      <span className="relative flex items-center justify-between gap-4 text-sm text-ink/60 transition-colors group-hover:text-paper/70 sm:col-span-3 sm:pr-4">
        <span>{project.note}</span>
        <span className="grid size-11 shrink-0 place-items-center rounded-full border border-navy/20 text-navy transition-[background-color,color,border-color,transform] duration-500 group-hover:rotate-45 group-hover:border-brass group-hover:bg-brass">
          <ArrowUpRight className="size-4" />
        </span>
      </span>
    </a>
  );
}
