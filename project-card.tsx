import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Project } from "@/lib/content"

export function ProjectCard({ project }: { project: Project }) {
  const lead = project.stats?.[0]
  return (
    <article className="copy-left group relative flex flex-col rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg hover:shadow-black/5">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
          {project.category}
        </span>
        {lead && (
          <span className="text-right font-display text-sm font-bold text-terracotta">
            {lead.value} <span className="sr-only">{lead.label}</span>
          </span>
        )}
      </div>
      <h3 className="mt-5 text-lg font-bold leading-snug">
        <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
          {project.title}
        </Link>
      </h3>
      <p className="mt-1 text-left text-sm font-medium text-terracotta">{project.short}</p>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary">
        Read case study
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </article>
  )
}
