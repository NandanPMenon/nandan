import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { teamLoom } from "@/lib/content"
import { PageHeader, SectionHeading } from "@/components/page-header"
import { ThreadMark, WeaveBand, threadColors } from "@/components/weave"

export const metadata: Metadata = {
  title: "Team LOOM",
  description:
    "Team LOOM — Nandan P Menon's learning team at Muthoot Business School: six members, different threads woven into one.",
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/)
  return parts.length === 1 ? parts[0][0] : `${parts[0][0]}${parts[parts.length - 1][0]}`
}

export default function TeamLoomPage() {
  return (
    <>
      <PageHeader eyebrow={`${teamLoom.name} · ${teamLoom.institution}`} title="Different threads," accent="woven into one." />

      <section
        aria-label="About Team LOOM"
        className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 md:grid-cols-[1fr_1.15fr] md:gap-14"
      >
        <div className="relative">
          <div className="weave-texture absolute -inset-3 rounded-[1.75rem] sm:-inset-4" aria-hidden="true" />
          <Image
            src={teamLoom.emblem.src}
            alt="Team LOOM emblem: interwoven gold and blue threads beside the word LOOM and the line 'Different threads, woven into one.'"
            width={teamLoom.emblem.width}
            height={teamLoom.emblem.height}
            sizes="(min-width: 768px) 45vw, 100vw"
            className="relative h-auto w-full rounded-2xl shadow-xl shadow-black/10"
          />
        </div>
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">
            {teamLoom.name} <span className="font-serif font-normal italic text-primary">– {teamLoom.tagline}</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{teamLoom.description}</p>
        </div>
      </section>

      <section aria-labelledby="threads" className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Six threads" title="The members of Team LOOM" id="threads" />
        <div className="weave-texture relative overflow-hidden rounded-2xl border border-border bg-card/60 px-5 pb-8 pt-4 sm:px-8">
          <WeaveBand className="h-20 w-full sm:h-24" />
          <ul className="copy-left mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {teamLoom.members.map((name, i) => (
              <li
                key={name}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-700"
                style={{ animationDelay: `${300 + i * 90}ms` }}
              >
                <span
                  className="flex size-14 shrink-0 items-center justify-center rounded-full border-[3px] bg-background font-display text-lg font-bold"
                  style={{ borderColor: threadColors[i % threadColors.length] }}
                  aria-hidden="true"
                >
                  {initials(name)}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-lg font-semibold leading-tight">{name}</span>
                  <ThreadMark color={threadColors[i % threadColors.length]} seed={i * 1.1} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="loom-reflection" className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
        <div className="rounded-2xl bg-secondary p-8 sm:p-12">
          <SectionHeading eyebrow="Reflection" title="What Team LOOM has meant to me" id="loom-reflection" />
          <blockquote className="max-w-4xl border-l-2 border-terracotta-soft pl-5 font-serif text-lg italic leading-relaxed text-foreground sm:pl-8 sm:text-xl">
            {teamLoom.reflection}
          </blockquote>
        </div>
        <p className="mt-8 text-left text-sm text-muted-foreground">
          Looking for specific events?{" "}
          <Link href="/achievements" className="inline-flex items-center gap-1 font-semibold text-primary underline-offset-4 hover:underline">
            See Achievements &amp; Events
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </p>
      </section>
    </>
  )
}
