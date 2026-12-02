import type { Metadata } from "next"
import { ArrowDown, CalendarClock, Check, ExternalLink, Footprints, Mountain, Tent, TrendingUp } from "lucide-react"
import { developmentPlan, leadershipLab } from "@/lib/content"
import { PageHeader, SectionHeading } from "@/components/page-header"
import { DocumentCard } from "@/components/document-card"

const levelIcon = { "Next step": Footprints, "Base camp": Tent, Summit: Mountain } as const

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
      <div className="mx-auto -mt-4 mb-10 max-w-6xl px-5 sm:px-8">
        <a
          href="#leadership-lab"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          Also on this page: Leadership Lab &amp; ILDP
          <ArrowDown className="size-4" aria-hidden="true" />
        </a>
      </div>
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
            <dl className="copy-left grid gap-px bg-border md:grid-cols-3">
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

      <LeadershipLabSection />
    </>
  )
}

function LeadershipLabSection() {
  const ll = leadershipLab
  return (
    <section
      id="leadership-lab"
      aria-labelledby="leadership-lab-title"
      className="mx-auto mt-24 max-w-6xl scroll-mt-24 px-5 sm:px-8"
    >
      <SectionHeading eyebrow="Leadership Lab & ILDP" title="My Individual Leader Development Plan" id="leadership-lab-title" />

      {/* Dream and five-year goal, with the original report */}
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <article className="copy-left rounded-2xl bg-primary p-8 text-primary-foreground sm:p-10">
          <p className="text-left text-xs font-semibold uppercase tracking-[0.2em] opacity-75">
            {ll.session} · {ll.date}
          </p>
          <p className="mt-7 text-left text-xs font-semibold uppercase tracking-wider opacity-75">My dream</p>
          <p className="mt-1 font-serif text-2xl italic sm:text-3xl">{ll.dream}</p>
          <p className="mt-7 text-left text-xs font-semibold uppercase tracking-wider opacity-75">My 5-year goal</p>
          <p className="mt-2 text-lg leading-relaxed opacity-95">{ll.fiveYearGoal}</p>
        </article>
        <DocumentCard doc={ll.report} />
      </div>

      {/* Goal map: next steps → base camps → summit */}
      <article className="mt-6 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h3 className="text-xl font-bold">My goal map</h3>
        <p className="mt-1 text-left text-sm text-muted-foreground">
          One choice at each level, each one making the next possible — from the next 30 days to the five-year summit.
        </p>
        <ol className="copy-left relative mt-8 grid gap-6 lg:grid-cols-5 lg:gap-5">
          <span className="absolute left-[18px] top-2 bottom-2 w-px bg-border lg:left-2 lg:right-2 lg:top-[18px] lg:bottom-auto lg:h-px lg:w-auto" aria-hidden="true" />
          {ll.map.map((m, i) => {
            const Icon = levelIcon[m.level as keyof typeof levelIcon]
            const summit = m.level === "Summit"
            return (
              <li key={m.when} className="relative grid grid-cols-[36px_1fr] gap-4 lg:block">
                <span
                  className={`relative z-10 flex size-9 items-center justify-center rounded-full border-2 ${
                    summit
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-primary/40 bg-card text-primary"
                  }`}
                  aria-hidden="true"
                >
                  <Icon className="size-4" />
                </span>
                <div className="lg:mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                    <span className="sr-only">Step {i + 1}: </span>
                    {m.level}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold">{m.when}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.choice}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </article>

      {/* SMART goal + skills and actions */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <article className="copy-left rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h3 className="text-xl font-bold">My focus goal, made SMART</h3>
          <dl className="mt-6 space-y-4">
            {ll.smart.map((s) => (
              <div key={s.letter} className="flex gap-4">
                <dt className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent font-display text-lg font-bold text-accent-foreground">
                  <span aria-hidden="true">{s.letter}</span>
                  <span className="sr-only">{s.label}</span>
                </dt>
                <dd className="flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground" aria-hidden="true">
                    {s.label}
                  </span>
                  <span className="mt-0.5 block leading-relaxed">{s.text}</span>
                </dd>
              </div>
            ))}
          </dl>
        </article>

        <article className="copy-left rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h3 className="text-xl font-bold">Skills self-assessment</h3>
          <p className="mt-6 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Strengths</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {ll.strengths.map((s) => (
              <li
                key={s}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-sm font-medium"
              >
                <Check className="size-3.5 text-primary" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            The two I most need to build
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {ll.toBuild.map((s) => (
              <li
                key={s}
                className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-sm font-semibold text-accent-foreground"
              >
                <TrendingUp className="size-3.5" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>

          <h4 className="mt-8 text-base font-bold">Actions</h4>
          <ul className="mt-3 divide-y divide-border">
            {ll.actions.map((a) => (
              <li key={a.then} className="py-3 first:pt-0 last:pb-0">
                <span className="block text-xs font-semibold text-terracotta">
                  {a.when} · <span className="font-medium text-muted-foreground">starting: {a.start}</span>
                </span>
                <span className="mt-0.5 block leading-relaxed">{a.then}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>

      {/* Challenges, plan, support */}
      <div className="copy-left mt-6 grid gap-6 md:grid-cols-3">
        {[
          { label: "My challenge", text: ll.challenge },
          { label: "My plan", text: ll.plan },
          { label: "Support", text: ll.support },
        ].map((c) => (
          <article key={c.label} className="rounded-2xl border border-border bg-card p-6">
            <p className="text-left text-xs font-semibold uppercase tracking-wider text-primary">{c.label}</p>
            <p className="mt-2 leading-relaxed">{c.text}</p>
          </article>
        ))}
      </div>
      <article className="copy-left mt-6 rounded-2xl border border-dashed border-primary/40 bg-accent/40 p-6 sm:p-8">
        <p className="text-left text-xs font-semibold uppercase tracking-wider text-primary">
          What success looks like · 28 Feb 2027
        </p>
        <p className="mt-2 leading-relaxed">{ll.success}</p>
      </article>

      {/* Reflection, tied to the report */}
      <div className="mt-6 rounded-2xl bg-secondary p-8 sm:p-12">
        <p className="text-left text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">Reflection</p>
        <blockquote className="mt-4 max-w-4xl border-l-2 border-terracotta-soft pl-5 font-serif text-lg italic leading-relaxed text-foreground sm:pl-8 sm:text-xl">
          {ll.reflection}
        </blockquote>
        <a
          href={ll.report.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          <ExternalLink className="size-4" aria-hidden="true" />
          Read the full Leadership Lab report (PDF)
        </a>
      </div>
    </section>
  )
}
