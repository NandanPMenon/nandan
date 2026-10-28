import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Download, MapPin } from "lucide-react"
import { profile, documents } from "@/lib/content"

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 md:grid-cols-[1.25fr_1fr] md:pt-20">
      <div>
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-left text-xs font-medium text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          PGDM candidate · Open to marketing opportunities
        </p>
        <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
          Nandan <span className="font-serif font-normal italic text-primary">P</span> Menon
        </h1>
        <p className="mt-4 text-left font-display text-lg font-semibold text-terracotta sm:text-xl">{profile.role}</p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          BBA graduate in Marketing with a minor in Finance from Symbiosis Centre for Management Studies, Hyderabad,
          now pursuing a PGDM at Muthoot Business School. I work where brand strategy meets research — from
          insurance distribution studies to planning an out-of-home campaign across three states.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            View my work
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={documents.resume.href}
            download
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition-colors hover:bg-secondary"
          >
            <Download className="size-4" aria-hidden="true" />
            Download resume
          </a>
        </div>
        <p className="mt-8 flex items-center gap-2 text-left text-sm text-muted-foreground">
          <MapPin className="size-4 text-terracotta" aria-hidden="true" />
          {profile.location}
        </p>
      </div>

      <div className="relative mx-auto w-full max-w-sm">
        <div
          className="absolute inset-x-0 bottom-0 top-10 rounded-t-full bg-primary/90 dark:bg-primary/30"
          aria-hidden="true"
        />
        <div
          className="absolute -right-3 top-16 size-20 rounded-full border-2 border-terracotta-soft/60"
          aria-hidden="true"
        />
        <Image
          src={profile.portrait || "/placeholder.svg"}
          alt="Portrait of Nandan P Menon"
          width={460}
          height={600}
          priority
          className="relative z-10 mx-auto h-auto w-[88%] object-contain"
        />
        <div className="absolute -left-4 bottom-8 z-20 rounded-xl border border-border bg-card px-4 py-3 shadow-lg shadow-black/5">
          <p className="text-left font-display text-2xl font-bold text-primary">7.02</p>
          <p className="text-left text-xs text-muted-foreground">BBA CGPA / 10</p>
        </div>
      </div>
    </section>
  )
}
