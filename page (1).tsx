import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Download, ExternalLink, Images, Trophy, Users } from "lucide-react"
import { documents, leadership, tarang } from "@/lib/content"
import { PageHeader, SectionHeading } from "@/components/page-header"
import { ZoomablePhoto } from "@/components/photo-lightbox"

export const metadata: Metadata = {
  title: "Achievements & Events",
  description:
    "Events and achievements of Nandan P Menon — TARANG 2026 at NIT Calicut, sport and leadership, and service learning.",
}

export default function AchievementsPage() {
  const facts = [
    { label: "Institution", value: tarang.institution },
    { label: "Competition", value: tarang.competition },
    { label: "Participation", value: tarang.participation },
    { label: "Recognition", value: tarang.recognition },
  ]
  const cert = tarang.certificate
  const redRope = documents.redRope

  return (
    <>
      <PageHeader
        eyebrow="Achievements & Events"
        title="Events, sport &"
        accent="recognition."
        intro="Competitions, events and extracurricular achievements, each supported by a certificate, photograph or record."
      />

      {/* TARANG — featured event */}
      <section aria-labelledby="tarang" className="mx-auto max-w-6xl px-5 sm:px-8">
        <article className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="grid md:grid-cols-[0.85fr_1.15fr]">
            <div className="border-b border-border bg-secondary/60 p-4 sm:p-6 md:border-b-0 md:border-r">
              <ZoomablePhoto photo={tarang.photo} sizes="(min-width: 768px) 40vw, 100vw" />
              <p className="mt-3 text-left text-xs text-muted-foreground">
                The team that took part in TARANG at NIT Calicut · select the photo to enlarge
              </p>
            </div>

            <div className="copy-left flex flex-col p-6 sm:p-10">
              <p className="inline-flex items-center gap-2 text-left text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                <Trophy className="size-4" aria-hidden="true" />
                Featured event · 2026
              </p>
              <h2 id="tarang" className="mt-3 text-3xl font-bold sm:text-4xl">
                {tarang.event}
              </h2>
              <p className="mt-2 font-medium text-foreground">{tarang.organiser}, NIT Calicut</p>

              <dl className="mt-7 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
                {facts.map((f) => (
                  <div key={f.label} className="bg-card p-4">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{f.label}</dt>
                    <dd className="mt-1 text-sm font-medium leading-relaxed">{f.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-7 leading-relaxed text-muted-foreground">{tarang.description}</p>

              <blockquote className="mt-7 border-l-2 border-terracotta-soft pl-5 font-serif text-lg italic leading-relaxed text-foreground">
                {tarang.reflection}
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center gap-4 rounded-xl border border-border bg-background p-3 pr-5">
                <a
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block h-16 w-24 shrink-0 overflow-hidden rounded-md border border-border"
                >
                  <Image src={cert.preview} alt={`Preview of ${cert.title}`} fill sizes="96px" className="object-cover" />
                  <span className="sr-only">Open {cert.title} in a new tab</span>
                </a>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{cert.title}</p>
                  <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium">
                    <a
                      href={cert.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-primary underline-offset-4 hover:underline"
                    >
                      <ExternalLink className="size-4" aria-hidden="true" />
                      View certificate
                    </a>
                    <a
                      href={cert.href}
                      download
                      className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
                    >
                      <Download className="size-4" aria-hidden="true" />
                      Download
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* Sport & leadership + service learning */}
      <section aria-label="Other achievements" className="mx-auto mt-20 max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Beyond the classroom" title="Sport, leadership & service" />
        <div className="grid gap-6 md:grid-cols-[1.35fr_1fr]">
          <article className="copy-left rounded-2xl bg-primary p-8 text-primary-foreground sm:p-10">
            <p className="text-left text-xs font-semibold uppercase tracking-[0.2em] opacity-75">Sport & leadership</p>
            <h3 className="mt-2 text-2xl font-bold">On the field and on the council</h3>
            <ul className="mt-6 space-y-3">
              {leadership.map((item) => (
                <li key={item} className="flex gap-3 border-b border-primary-foreground/15 pb-3 last:border-0">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary-foreground/70" aria-hidden="true" />
                  <span className="flex-1">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/resume"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 opacity-90 hover:underline hover:opacity-100"
            >
              Recorded on my resume
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </article>

          <article className="copy-left flex flex-col rounded-2xl border border-border bg-card p-8 sm:p-10">
            <p className="text-left text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">Service learning</p>
            <h3 className="mt-2 text-2xl font-bold">Red Rope Movement</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Completed a 120-hour service-learning internship with Red Rope Movement, focusing on human trafficking
              awareness and prevention.
            </p>
            <p className="mt-2 text-xs font-medium text-terracotta">{redRope.date}</p>
            <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6 text-sm font-medium">
              <a
                href={redRope.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-primary underline-offset-4 hover:underline"
              >
                <ExternalLink className="size-4" aria-hidden="true" />
                View certificate
              </a>
              <Link
                href="/projects/red-rope-service-learning"
                className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
              >
                <ArrowUpRight className="size-4" aria-hidden="true" />
                Case study
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Related, kept distinct */}
      <section aria-label="Related pages" className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
        <ul className="grid gap-4 sm:grid-cols-2">
          {[
            { href: "/gallery", label: "Gallery", desc: "Photographs from events and experiences.", icon: Images },
            { href: "/team-loom", label: "Team LOOM", desc: "My learning team at Muthoot Business School.", icon: Users },
          ].map((item) => (
            <li key={item.href} className="text-left">
              <Link
                href={item.href}
                className="group flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg hover:shadow-black/5"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <item.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex-1">
                  <span className="block font-display font-semibold">{item.label}</span>
                  <span className="block text-sm text-muted-foreground">{item.desc}</span>
                </span>
                <ArrowUpRight
                  className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
