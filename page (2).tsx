import type { Metadata } from "next"
import { careerGoals } from "@/lib/content"
import { PageHeader, SectionHeading } from "@/components/page-header"

export const metadata: Metadata = {
  title: "Career Goals",
  description: "Short- and long-term career goals of Nandan P Menon in marketing, brand strategy and market research.",
}

export default function CareerGoalsPage() {
  const horizons = [careerGoals.shortTerm, careerGoals.longTerm]
  return (
    <>
      <PageHeader eyebrow="Career Goals" title="Where I am" accent="heading next." />

      <section aria-label="Career statement" className="mx-auto max-w-6xl px-5 sm:px-8">
        <blockquote className="max-w-4xl border-l-4 border-terracotta-soft pl-6 font-serif text-2xl italic leading-relaxed text-foreground sm:pl-10 sm:text-3xl">
          {careerGoals.statement}
        </blockquote>
      </section>

      <section aria-label="Goal horizons" className="mx-auto mt-20 grid max-w-6xl gap-6 px-5 sm:px-8 md:grid-cols-2">
        {horizons.map((h, i) => (
          <article
            key={h.horizon}
            className={`copy-left rounded-2xl p-8 sm:p-10 ${i === 0 ? "border border-border bg-card" : "bg-primary text-primary-foreground"}`}
          >
            <p
              className={`text-left text-xs font-semibold uppercase tracking-[0.2em] ${i === 0 ? "text-terracotta" : "opacity-75"}`}
            >
              {i === 0 ? "Short term" : "Long term"}
            </p>
            <h2 className="mt-2 text-2xl font-bold">{h.horizon}</h2>
            <ol className="mt-8 space-y-5">
              {h.items.map((item, idx) => (
                <li key={item} className="flex gap-4">
                  <span
                    className={`font-display text-sm font-bold ${i === 0 ? "text-primary" : "opacity-70"}`}
                    aria-hidden="true"
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className={`flex-1 leading-relaxed ${i === 0 ? "text-muted-foreground" : "opacity-90"}`}>
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </section>

      <section aria-labelledby="direction" className="mx-auto mt-24 grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Target roles" title="Roles I am working towards" id="direction" />
          <ul className="flex flex-wrap gap-2.5">
            {careerGoals.roles.map((r) => (
              <li key={r} className="rounded-full bg-accent px-4 py-2 text-left text-sm font-semibold text-accent-foreground">
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeading eyebrow="Sectors" title="Industries of interest" />
          <ul className="flex flex-wrap gap-2.5">
            {careerGoals.industries.map((r) => (
              <li
                key={r}
                className="rounded-full border border-border bg-card px-4 py-2 text-left text-sm font-semibold"
              >
                {r}
              </li>
            ))}
          </ul>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            My internships in insurance and financial services, along with a long-standing interest in automobiles and
            industry trends, shape the sectors where I want to apply my marketing skills.
          </p>
        </div>
      </section>
    </>
  )
}
