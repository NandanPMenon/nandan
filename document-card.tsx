import Image from "next/image"
import { Download, ExternalLink } from "lucide-react"
import type { DocumentFile } from "@/lib/content"

export function DocumentCard({ doc }: { doc: DocumentFile }) {
  return (
    <article className="copy-left group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/5">
      <a
        href={doc.href}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[4/3] overflow-hidden border-b border-border bg-muted"
      >
        <Image
          src={doc.preview || "/placeholder.svg"}
          alt={`Preview of ${doc.title}`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="sr-only">Open {doc.title} in a new tab</span>
      </a>
      <div className="flex flex-1 flex-col p-5">
        {doc.category && (
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">{doc.category}</p>
        )}
        <h3 className="text-base font-semibold leading-snug">{doc.title}</h3>
        <p className="mt-1.5 text-sm text-muted-foreground">{doc.issuer}</p>
        <p className="mt-1 text-xs font-medium text-terracotta">
          {doc.date}
          {doc.pages ? ` · ${doc.pages} pages` : ""}
        </p>
        {doc.description && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{doc.description}</p>}
        <div className="mt-auto flex gap-4 pt-5 text-sm font-medium">
          <a
            href={doc.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-primary hover:underline underline-offset-4"
          >
            <ExternalLink className="size-4" aria-hidden="true" />
            {doc.href.endsWith(".pdf") && doc.category ? "View PDF" : "View"}
          </a>
          <a
            href={doc.href}
            download
            className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
          >
            <Download className="size-4" aria-hidden="true" />
            {doc.href.endsWith(".pdf") && doc.category ? "Download PDF" : "Download"}
          </a>
        </div>
      </div>
    </article>
  )
}
