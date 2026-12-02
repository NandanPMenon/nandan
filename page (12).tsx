import type { Metadata } from "next"
import { Megaphone, Search, BarChart3, Users, MessageSquare } from "lucide-react"
import { skillGroups, interests } from "@/lib/content"
import { PageHeader, SectionHeading } from "@/components/page-header"

export const metadata: Metadata = {
  title: "Skills",
  description: "Marketing, research, analytics, leadership and communication skills — each backed by project evidence.",
}

const icons = [Megaphone, Search, BarChart3, Users, MessageSquare]

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Skills"
        title="Skills I have"
        accent="put to work."
        intro="Every skill below is linked to where I applied it — in a research project, an internship or a leadership role — rather than listed in isolation."
      />

      <section aria-label="Skill groups" className="mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 md:grid-cols-2">
        {skillGroups.map((group, i) => {
          const Icon = icons[i]
          return (
            <article
              key={group.title}
              className={`copy-left rounded-xl border border-border bg-card p-7 ${i === 0 ? "md:col-span-2" : ""}`}
            >
              <div className="flex items-center gap-4">
                <span className="flex size-11 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h2 className="text-xl font-bold">{group.title}</h2>
              </div>
              <p className="mt-4 leading-relaxed text-muted-foreground">{group.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-background px-3 py-1.5 text-left text-sm font-medium"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">
                <span className="font-semibold text-terracotta">Applied in: </span>
                {group.evidence}
              </p>
            </article>
          )
        })}
      </section>

      <section aria-labelledby="interests" className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Off the clock" title="Interests" id="interests" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {interests.map((item) => (
            <li
              key={item}
              className="rounded-xl border border-dashed border-border px-5 py-6 text-left font-display font-semibold"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
