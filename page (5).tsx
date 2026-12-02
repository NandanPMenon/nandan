import type { Metadata } from "next"
import { education, certificates, leadership } from "@/lib/content"
import { PageHeader, SectionHeading } from "@/components/page-header"
import { DocumentCard } from "@/components/document-card"

export const metadata: Metadata = {
  title: "Education",
  description: "Academic background of Nandan P Menon — BBA (Marketing, minor in Finance) from SCMS Hyderabad and PGDM.",
}

export default function EducationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Education"
        title="An academic path built around"
        accent="business & marketing."
        intro="From the hills of the Nilgiris to Symbiosis in Hyderabad and now a PGDM in Kerala — each stage has added depth to how I understand markets, organisations and people."
      />

      <section aria-label="Academic timeline" className="mx-auto max-w-6xl px-5 sm:px-8">
        <ol className="relative border-l-2 border-border pl-8 sm:pl-12">
          {education.map((item) => (
            <li key={item.title} className="relative pb-14 text-left last:pb-0">
              <span
                className="absolute -left-[41px] top-1.5 size-4 rounded-full border-4 border-background bg-primary sm:-left-[57px]"
                aria-hidden="true"
              />
              <p className="text-left text-sm font-semibold text-terracotta">{item.period}</p>
              <div className="mt-2 rounded-xl border border-border bg-card p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold sm:text-2xl">{item.title}</h2>
                    <p className="mt-1 text-left font-medium text-foreground">{item.institution}</p>
                    <p className="text-left text-sm text-muted-foreground">{item.location}</p>
                  </div>
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                    {item.status}
                  </span>
                </div>
                <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-muted-foreground">
                  {item.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-terracotta-soft" aria-hidden="true" />
                      <span className="flex-1 sm:text-justify">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="beyond" className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 rounded-2xl bg-primary p-8 text-primary-foreground sm:p-12 md:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="text-left text-xs font-semibold uppercase tracking-[0.2em] opacity-75">Beyond the classroom</p>
            <h2 id="beyond" className="mt-2 text-2xl font-bold sm:text-3xl">
              Leadership & sport
            </h2>
            <p className="mt-4 leading-relaxed opacity-85">
              Sport has been a constant through every stage of my education, teaching me discipline, teamwork and how
              to lead under pressure.
            </p>
          </div>
          <ul className="space-y-3">
            {leadership.map((item) => (
              <li key={item} className="flex gap-3 border-b border-primary-foreground/15 pb-3 last:border-0">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary-foreground/70" aria-hidden="true" />
                <span className="flex-1">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="credentials" className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Verified" title="Academic credentials & certificates" id="credentials" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((doc) => (
            <DocumentCard key={doc.href} doc={doc} />
          ))}
        </div>
      </section>
    </>
  )
}
