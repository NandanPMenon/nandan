import type { Metadata } from "next"
import { projects } from "@/lib/content"
import { PageHeader } from "@/components/page-header"
import { ProjectCard } from "@/components/project-card"

export const metadata: Metadata = {
  title: "Projects",
  description: "Research and internship case studies: Muthoot Finance OOH campaign, Chola MS distribution research and more.",
}

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Research, internships &"
        accent="field work."
        intro="Each case study covers the context, what I set out to do, how I did it, what came out of it and what I learnt — with the original reports available to view."
      />
      <section aria-label="All projects" className="mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </section>
    </>
  )
}
