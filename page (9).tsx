import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Building2, CalendarDays, UserRound } from "lucide-react"
import { projects } from "@/lib/content"
import { SectionHeading } from "@/components/page-header"
import { DocumentCard } from "@/components/document-card"

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return {}
  return { title: project.title, description: project.summary }
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 leading-relaxed text-muted-foreground">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-terracotta-soft" aria-hidden="true" />
          <span className="flex-1 sm:text-justify">{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]

  const meta = [
    { icon: Building2, label: "Context", value: project.context },
    { icon: CalendarDays, label: "Period", value: project.period },
    { icon: UserRound, label: "Role", value: project.role },
  ]

  return (
    <article>
      <header className="mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All projects
        </Link>
        <p className="mt-8 text-left text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
          {project.category}
        </p>
        <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-[1.1] sm:text-5xl">{project.title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
        <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
          {meta.map((m) => (
            <div key={m.label} className="flex gap-3 bg-card p-5">
              <m.icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{m.label}</dt>
                <dd className="mt-1 text-sm font-medium leading-relaxed">{m.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </header>

      {project.stats && (
        <section aria-label="Key figures" className="bg-primary text-primary-foreground">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-12 sm:px-8 md:grid-cols-4">
            {project.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm opacity-80">{s.label}</dt>
                <dd className="text-left font-display text-4xl font-bold sm:text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <div className="mx-auto max-w-6xl space-y-20 px-5 pt-20 sm:px-8">
        <section aria-labelledby="problem" className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <SectionHeading eyebrow="01" title="The challenge" id="problem" />
          <p className="text-lg leading-relaxed text-muted-foreground">{project.problem}</p>
        </section>

        <section aria-labelledby="objectives" className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <SectionHeading eyebrow="02" title="Objectives" id="objectives" />
          <Bullets items={project.objectives} />
        </section>

        <section aria-labelledby="approach">
          <SectionHeading eyebrow="03" title="Approach" id="approach" />
          <ol className="copy-left grid gap-5 sm:grid-cols-2">
            {project.methods.map((m, i) => (
              <li key={m.label} className="rounded-xl border border-border bg-card p-6 text-left">
                <span className="font-display text-sm font-bold text-terracotta">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-lg font-bold">{m.label}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{m.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {project.findings && (
          <section aria-labelledby="findings">
            <SectionHeading eyebrow="04" title="Comparative findings" id="findings" />
            <div className="grid gap-5 lg:grid-cols-3">
              {project.findings.map((f) => (
                <div key={f.group} className="overflow-hidden rounded-xl border border-border bg-card">
                  <h3 className="border-b border-border bg-accent px-5 py-4 text-base font-bold text-accent-foreground">
                    {f.group}
                  </h3>
                  <dl className="divide-y divide-border">
                    {f.items.map((it) => (
                      <div key={it.area} className="px-5 py-4">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          {it.area}
                        </dt>
                        <dd className="mt-1 text-sm font-medium leading-relaxed">{it.finding}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="outcomes" className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <SectionHeading eyebrow={project.findings ? "05" : "04"} title="Outcomes" id="outcomes" />
          <Bullets items={project.outcomes} />
        </section>

        <section aria-labelledby="learnings" className="rounded-2xl bg-secondary p-8 sm:p-12">
          <SectionHeading title="What I learnt" id="learnings" />
          <div className="copy-left grid gap-6 md:grid-cols-3">
            {project.learnings.map((l) => (
              <blockquote
                key={l}
                className="border-l-2 border-terracotta-soft pl-5 font-serif text-lg italic leading-relaxed text-foreground"
              >
                {l}
              </blockquote>
            ))}
          </div>
        </section>

        {project.documents.length > 0 && (
          <section aria-labelledby="documents">
            <SectionHeading eyebrow="Evidence" title="Supporting documents" id="documents" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {project.documents.map((doc) => (
                <DocumentCard key={doc.href} doc={doc} />
              ))}
            </div>
          </section>
        )}

        <nav aria-label="Next project" className="border-t border-border pt-10">
          <Link href={`/projects/${next.slug}`} className="group flex items-center justify-between gap-6">
            <span>
              <span className="block text-left text-sm text-muted-foreground">Next project</span>
              <span className="mt-1 block font-display text-xl font-bold sm:text-2xl">{next.title}</span>
            </span>
            <ArrowRight
              className="size-6 shrink-0 text-primary transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </nav>
      </div>
    </article>
  )
}
