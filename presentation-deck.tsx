"use client"

import Image from "next/image"
import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { profile, education, projects, skillGroups, careerGoals, developmentPlan } from "@/lib/content"

function Slide({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto flex h-full w-full max-w-5xl flex-col justify-center">
      <p className="text-left text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold sm:text-5xl">{title}</h2>
      <div className="mt-8 sm:mt-10">{children}</div>
    </div>
  )
}

function Dot() {
  return <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-terracotta-soft" aria-hidden="true" />
}

const [muthoot, chola, comparative] = projects

const slides: { key: string; render: () => React.ReactNode }[] = [
  {
    key: "intro",
    render: () => (
      <div className="mx-auto grid h-full w-full max-w-5xl items-center gap-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-left text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">Portfolio</p>
          <h1 className="mt-4 text-5xl font-extrabold leading-[1.02] sm:text-7xl">
            Nandan <span className="font-serif font-normal italic text-primary">P</span> Menon
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground sm:text-xl">{profile.tagline}</p>
        </div>
        <div className="relative mx-auto hidden w-64 md:block">
          <div className="portrait-arch absolute inset-x-0 bottom-0 top-8 rounded-t-full" aria-hidden="true" />
          <Image
            src={profile.portrait || "/placeholder.svg"}
            alt="Portrait of Nandan P Menon"
            width={300}
            height={343}
            className="relative h-auto w-full"
            priority
          />
        </div>
      </div>
    ),
  },
  {
    key: "education",
    render: () => (
      <Slide eyebrow="Education" title="Academic journey">
        <ol className="grid gap-5 md:grid-cols-3">
          {education.map((e) => (
            <li key={e.title} className="rounded-xl border border-border bg-card p-6 text-left">
              <p className="text-left text-sm font-semibold text-terracotta">{e.period}</p>
              <h3 className="mt-2 text-lg font-bold">{e.title}</h3>
              <p className="mt-1 text-left text-sm text-muted-foreground">{e.institution}</p>
              <p className="mt-4 text-left text-sm font-semibold text-primary">{e.status}</p>
            </li>
          ))}
        </ol>
      </Slide>
    ),
  },
  ...[muthoot, chola, comparative].map((p) => ({
    key: p.slug,
    render: () => (
      <Slide eyebrow={p.short} title={p.title}>
        <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{p.summary}</p>
        {p.stats && (
          <dl className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {p.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse rounded-xl bg-primary p-5 text-primary-foreground">
                <dt className="mt-1 text-xs opacity-80 sm:text-sm">{s.label}</dt>
                <dd className="text-left font-display text-3xl font-bold sm:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {p.outcomes.slice(0, 4).map((o) => (
            <li key={o} className="flex gap-3 leading-relaxed">
              <Dot />
              <span className="flex-1 sm:text-justify">{o}</span>
            </li>
          ))}
        </ul>
      </Slide>
    ),
  })),
  {
    key: "skills",
    render: () => (
      <Slide eyebrow="Skills" title="What I bring">
        <div className="copy-left grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g) => (
            <div key={g.title} className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-bold">{g.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.skills.join(" · ")}</p>
            </div>
          ))}
        </div>
      </Slide>
    ),
  },
  {
    key: "goals",
    render: () => (
      <Slide eyebrow="Career Goals" title="Where I am heading">
        <blockquote className="max-w-3xl border-l-4 border-terracotta-soft pl-6 font-serif text-xl italic leading-relaxed sm:text-2xl">
          {careerGoals.statement}
        </blockquote>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[careerGoals.shortTerm, careerGoals.longTerm].map((h) => (
            <div key={h.horizon}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">{h.horizon}</h3>
              <ul className="mt-3 space-y-2">
                {h.items.map((i) => (
                  <li key={i} className="flex gap-3 leading-relaxed text-muted-foreground">
                    <Dot />
                    <span className="flex-1 sm:text-justify">{i}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Slide>
    ),
  },
  {
    key: "plan",
    render: () => (
      <Slide eyebrow="Development Plan" title="How I will grow">
        <ol className="copy-left grid gap-4 md:grid-cols-2">
          {developmentPlan.map((d) => (
            <li key={d.area} className="rounded-xl border border-border bg-card p-5 text-left">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-bold">{d.area}</h3>
                <span className="shrink-0 text-xs font-semibold text-terracotta">{d.timeline}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.target}</p>
            </li>
          ))}
        </ol>
      </Slide>
    ),
  },
  {
    key: "thanks",
    render: () => (
      <div className="mx-auto flex h-full max-w-3xl flex-col items-center justify-center text-center">
        <h2 className="text-center text-5xl font-extrabold sm:text-7xl">
          Thank <span className="font-serif font-normal italic text-primary">you.</span>
        </h2>
        <p className="mt-6 text-center text-lg text-muted-foreground">
          {profile.email} · {profile.phone}
        </p>
      </div>
    ),
  },
]

export function PresentationDeck() {
  const [index, setIndex] = useState(0)
  const total = slides.length
  const go = useCallback((n: number) => setIndex((i) => Math.min(Math.max(i + n, 0), total - 1)), [total])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " "].includes(e.key)) {
        e.preventDefault()
        go(1)
      } else if (["ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault()
        go(-1)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [go])

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <span className="font-display text-sm font-semibold">{profile.name}</span>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          <X className="size-4" aria-hidden="true" />
          Exit
        </Link>
      </div>

      <section
        aria-roledescription="slide"
        aria-label={`Slide ${index + 1} of ${total}`}
        className="flex flex-1 overflow-y-auto px-5 py-8 sm:px-12"
      >
        <div key={slides[index].key} className="w-full animate-in fade-in slide-in-from-right-4 duration-500">
          {slides[index].render()}
        </div>
      </section>

      <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-4 sm:px-8">
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={index === 0}
          className="inline-flex size-11 items-center justify-center rounded-full border border-border hover:bg-secondary disabled:opacity-40"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
          <span className="sr-only">Previous slide</span>
        </button>
        <div className="flex flex-1 items-center justify-center gap-1.5" aria-hidden="true">
          {slides.map((s, i) => (
            <span
              key={s.key}
              className={`h-1.5 rounded-full transition-all ${i === index ? "w-8 bg-primary" : "w-1.5 bg-border"}`}
            />
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          Slide {index + 1} of {total}
        </p>
        <button
          type="button"
          onClick={() => go(1)}
          disabled={index === total - 1}
          className="inline-flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-40"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
          <span className="sr-only">Next slide</span>
        </button>
      </div>
    </div>
  )
}
