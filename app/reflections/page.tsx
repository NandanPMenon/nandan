import type { Metadata } from "next"
import { reflections } from "@/lib/content"
import { PageHeader } from "@/components/page-header"

export const metadata: Metadata = {
  title: "Reflections",
  description: "Personal reflections on research, internships, leadership and areas for growth.",
}

export default function ReflectionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reflections"
        title="What the work"
        accent="taught me."
        intro="Looking back at my research, internship and leadership experiences — what went well, what surprised me, and where I still need to grow."
      />
      <section aria-label="Reflections" className="mx-auto max-w-3xl px-5 sm:px-8">
        <ol className="space-y-16">
          {reflections.map((r, i) => (
            <li key={r.title} className="grid gap-4 text-left sm:grid-cols-[4rem_1fr]">
              <span className="font-serif text-4xl italic text-terracotta" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="text-2xl font-bold">{r.title}</h2>
                <p className="mt-4 text-lg leading-[1.8] text-muted-foreground">{r.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
