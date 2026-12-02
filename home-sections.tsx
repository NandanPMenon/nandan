import Link from "next/link"
import {
  ArrowUpRight,
  GraduationCap,
  Target,
  Lightbulb,
  LineChart,
  FileText,
  Mail,
  Trophy,
  Users,
  Images,
} from "lucide-react"
import { projects, leadership } from "@/lib/content"
import { SectionHeading } from "@/components/page-header"
import { ProjectCard } from "@/components/project-card"

const highlights = [
  { value: "2", label: "Full research & internship reports" },
  { value: "76", label: "Respondents in insurance study" },
  { value: "200+", label: "OOH sites evaluated & tracked" },
  { value: "120", label: "Hours of service learning" },
]

export function Highlights() {
  return (
    <section aria-label="Highlights" className="mx-auto max-w-6xl px-5 sm:px-8">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
        {highlights.map((h) => (
          <div key={h.label} className="flex flex-col-reverse bg-card p-6 sm:p-8">
            <dt className="mt-1 text-sm text-muted-foreground">{h.label}</dt>
            <dd className="text-left font-display text-4xl font-bold text-primary">{h.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function About() {
  return (
    <section aria-labelledby="about" className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-[1fr_1.4fr]">
      <SectionHeading eyebrow="About" title="Curious about brands, grounded in data." id="about" />
      <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
        <p>
          My interest in marketing comes from wanting to understand why people choose what they choose — and how a
          company can earn that choice. At SCMS Hyderabad I specialised in Marketing with a minor in Finance, which
          taught me to weigh creative ideas against cost, reach and return.
        </p>
        <p>
          My Semester V research at Chola MS General Insurance took me into the field with Area Managers, Sales
          Managers and agents. Later, as a Marketing Intern at Muthoot Finance, I helped evaluate, coordinate and
          monitor an out-of-home campaign across Tamil Nadu, Karnataka and Hyderabad.
        </p>
        <ul className="grid gap-2 pt-2 text-sm">
          {leadership.slice(0, 4).map((item) => (
            <li key={item} className="flex gap-2.5 text-left text-foreground">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-terracotta-soft" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function FeaturedProjects() {
  return (
    <section aria-labelledby="featured" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow="Selected work" title="Research & internship projects" id="featured" />
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          All projects
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {projects.slice(0, 3).map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  )
}

const explore = [
  { href: "/education", label: "Education", desc: "BBA at SCMS Hyderabad and PGDM in progress.", icon: GraduationCap },
  { href: "/skills", label: "Skills", desc: "Marketing, research, analytics and leadership.", icon: LineChart },
  {
    href: "/achievements",
    label: "Achievements & Events",
    desc: "TARANG at NIT Calicut, sport and service learning.",
    icon: Trophy,
  },
  { href: "/team-loom", label: "Team LOOM", desc: "My learning team at Muthoot Business School.", icon: Users },
  { href: "/gallery", label: "Gallery", desc: "Moments from events and experiences.", icon: Images },
  { href: "/career-goals", label: "Career Goals", desc: "Where I am heading and why.", icon: Target },
  { href: "/reflections", label: "Reflections", desc: "What my work has taught me.", icon: Lightbulb },
  { href: "/resume", label: "Resume & Certificates", desc: "Documents and verified credentials.", icon: FileText },
  { href: "/contact", label: "Contact", desc: "Get in touch about opportunities.", icon: Mail },
]

export function Explore() {
  return (
    <section aria-labelledby="explore" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeading eyebrow="Explore" title="More about my journey" id="explore" />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {explore.map((item) => (
          <li key={item.href} className="text-left">
            <Link
              href={item.href}
              className="group flex h-full items-start gap-4 rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg hover:shadow-black/5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <item.icon className="size-5" aria-hidden="true" />
              </span>
              <span className="flex-1">
                <span className="flex items-center justify-between font-display font-semibold">
                  {item.label}
                  <ArrowUpRight
                    className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{item.desc}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
