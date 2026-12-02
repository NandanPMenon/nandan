import type { Metadata } from "next"
import Image from "next/image"
import { Download, ExternalLink } from "lucide-react"
import { documents, certificates, reports } from "@/lib/content"
import { PageHeader, SectionHeading } from "@/components/page-header"
import { DocumentCard } from "@/components/document-card"

export const metadata: Metadata = {
  title: "Resume & Certificates",
  description: "Download the resume of Nandan P Menon and view academic and internship certificates and reports.",
}

export default function ResumePage() {
  const resume = documents.resume
  return (
    <>
      <PageHeader
        eyebrow="Resume"
        title="Resume, reports &"
        accent="certificates."
        intro="Download my resume or browse the original reports and certificates that support the work on this site."
      />

      <section aria-label="Resume" className="mx-auto grid max-w-6xl items-start gap-10 px-5 sm:px-8 md:grid-cols-[1.1fr_1fr]">
        <a
          href={resume.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden rounded-xl border border-border bg-card shadow-xl shadow-black/5"
        >
          <Image
            src={resume.preview || "/placeholder.svg"}
            alt="First page of Nandan P Menon's resume"
            width={935}
            height={1210}
            className="h-auto w-full"
          />
          <span className="sr-only">Open resume PDF in a new tab</span>
        </a>
        <div className="md:sticky md:top-28">
          <h2 className="text-3xl font-bold">Nandan P Menon — Resume</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            A two-page summary of my education, research projects, internships, skills and leadership experience. For
            privacy, personal details such as date of birth and home address have been removed from this public copy.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={resume.href}
              download
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Download className="size-4" aria-hidden="true" />
              Download PDF
            </a>
            <a
              href={resume.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold hover:bg-secondary"
            >
              <ExternalLink className="size-4" aria-hidden="true" />
              Open in new tab
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="reports" className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Reports" title="Research, internship & leadership reports" id="reports" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reports.map((doc) => (
            <DocumentCard key={doc.href} doc={doc} />
          ))}
        </div>
      </section>

      <section aria-labelledby="certs" className="mx-auto mt-20 max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Certificates" title="Degree & certificates" id="certs" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((doc) => (
            <DocumentCard key={doc.href} doc={doc} />
          ))}
        </div>
      </section>
    </>
  )
}
