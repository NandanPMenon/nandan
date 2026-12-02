import type { Metadata } from "next"
import { Mail, Phone, MapPin } from "lucide-react"
import { profile } from "@/lib/content"
import { PageHeader } from "@/components/page-header"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Nandan P Menon about marketing, research and analytics opportunities.",
}

export default function ContactPage() {
  const channels = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
    { icon: MapPin, label: "Based in", value: profile.location },
  ]
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's"
        accent="talk."
        intro="I am open to internships, roles and projects in marketing, brand strategy, market research and analytics. The quickest way to reach me is by email."
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-[1fr_1.4fr]" aria-label="Contact options">
        <ul className="space-y-4">
          {channels.map((c) => (
            <li key={c.label} className="text-left">
              <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <c.icon className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {c.label}
                  </p>
                  {c.href ? (
                    <a href={c.href} className="mt-1 block break-all font-medium text-primary hover:underline underline-offset-4">
                      {c.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-left font-medium">{c.value}</p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
        <ContactForm />
      </section>
    </>
  )
}
