import type { Metadata } from "next"
import { CalendarClock } from "lucide-react"
import { developmentPlan } from "@/lib/content"
import { PageHeader } from "@/components/page-header"

export const metadata: Metadata = {
  title: "Development Plan",
  description: "A professional development plan covering analytics, brand strategy, communication and digital marketing.",
}

export default function DevelopmentPlanPage() {
  return (
    <>
      <PageHeader
        eyebrow="Development Plan"
        title="A plan for"
        accent="deliberate growth."
        intro="Four focus areas, each with where I am today, where I want to be and the concrete steps that will get me there."
      />
      <section aria-label="Development areas" className="mx-auto max-w-6xl space-y-6 px-5 sm:px-8">
        {developmentPlan.map((item, i) => (
          <article key={item.area} className="overflow-hidden rounded-2xl border border-border bg-card">
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-5 sm:px-8">
              <h2 className="flex items-center gap-4 text-xl font-bold">
                <span className="font-serif text-2xl font-normal italic text-terracotta" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.area}
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                <CalendarClock className="size-3.5" aria-hidden="true" />
                {item.timeline}
              </span>
            </header>
            <dl className="grid gap-px bg-border md:grid-cols-3">
              <div className="bg-card p-6 sm:p-8">
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Where I am</dt>
                <dd className="mt-2 leading-relaxed">{item.current}</dd>
              </div>
              <div className="bg-card p-6 sm:p-8">
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Where I want to be</dt>
                <dd className="mt-2 leading-relaxed">{item.target}</dd>
              </div>
              <div className="bg-secondary/60 p-6 sm:p-8">
                <dt className="text-xs font-semibold uppercase tracking-wider text-primary">Action steps</dt>
                <dd className="mt-2">
                  <ul className="space-y-2">
                    {item.actions.map((a) => (
                      <li key={a} className="flex gap-2.5 leading-relaxed">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        <span className="flex-1">{a}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </section>
    </>
  )
}
