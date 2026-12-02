"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Fragment, useEffect, useRef, useState } from "react"
import { ChevronDown, Menu, X, Presentation } from "lucide-react"
import { allNavLinks, experienceLinks, navLinks, profile } from "@/lib/content"
import { ThemeToggle } from "@/components/theme-toggle"
import { PaletteSwitcher } from "@/components/palette-switcher"
import { cn } from "@/lib/utils"

const linkClass =
  "whitespace-nowrap rounded-md px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"

function ExperiencesMenu({ isActive }: { isActive: (href: string) => boolean }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLLIElement>(null)
  const active = experienceLinks.some((l) => isActive(l.href))

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("pointerdown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("pointerdown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <li ref={ref} className="relative text-left">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="experiences-menu"
        onClick={() => setOpen((v) => !v)}
        className={cn(linkClass, "inline-flex items-center gap-1", active && "text-primary")}
      >
        Experiences
        <ChevronDown className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")} aria-hidden="true" />
      </button>
      {open && (
        <ul
          id="experiences-menu"
          className="absolute left-0 top-full z-50 mt-2 w-56 rounded-xl border border-border bg-popover p-1.5 shadow-xl shadow-black/10 animate-in fade-in slide-in-from-top-1 duration-150"
        >
          {experienceLinks.map((link) => (
            <li key={link.href} className="text-left">
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "block rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary",
                  isActive(link.href) ? "text-primary" : "text-popover-foreground",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  if (pathname === "/present") return null

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      {/* Slightly wider than page content so the full desktop menu fits on one line */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 xl:max-w-7xl">
        <Link href="/" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex size-9 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
            NM
          </span>
          <span className="font-display text-base font-semibold tracking-tight">{profile.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {navLinks.slice(1).map((link) => (
              <Fragment key={link.href}>
                <li className="text-left">
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(linkClass, isActive(link.href) && "text-primary")}
                  >
                    {link.label}
                  </Link>
                </li>
                {link.href === "/projects" && <ExperiencesMenu isActive={isActive} />}
              </Fragment>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href="/present"
            className="hidden items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground sm:inline-flex"
          >
            <Presentation className="size-4" aria-hidden="true" />
            <span className="xl:sr-only">Present</span>
          </Link>
          <PaletteSwitcher />
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md hover:bg-secondary xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-border bg-background px-5 pb-10 pt-4 xl:hidden"
        >
          <ul className="flex flex-col">
            {allNavLinks.map((link) => (
              <li key={link.href} className="text-left">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "block border-b border-border/60 py-4 font-display text-xl font-semibold",
                    isActive(link.href) ? "text-primary" : "text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="text-left">
              <Link
                href="/present"
                onClick={() => setOpen(false)}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-medium text-primary-foreground"
              >
                <Presentation className="size-4" aria-hidden="true" />
                Presentation mode
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
