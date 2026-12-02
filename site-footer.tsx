"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { allNavLinks, profile } from "@/lib/content"

export function SiteFooter() {
  const pathname = usePathname()
  if (pathname === "/present") return null

  return (
    <footer className="mt-24 border-t border-border bg-secondary/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr]">
        <div className="copy-left max-w-sm">
          <p className="font-display text-lg font-semibold text-foreground">{profile.name}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Marketing and business analytics portfolio. Open to roles and projects in brand strategy, market research
            and analytics.
          </p>
          <div className="mt-5 flex flex-col gap-1.5 text-sm">
            <a href={`mailto:${profile.email}`} className="text-primary underline-offset-4 hover:underline">
              {profile.email}
            </a>
            <a href={profile.phoneHref} className="text-muted-foreground hover:text-foreground">
              {profile.phone}
            </a>
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {allNavLinks.map((link) => (
              <li key={link.href} className="text-left">
                <Link href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-5 text-center text-xs text-muted-foreground sm:px-8">
          {"© 2026 Nandan P Menon. All documents shown are the author's own."}
        </p>
      </div>
    </footer>
  )
}
