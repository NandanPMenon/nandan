"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Palette } from "lucide-react"
import { useTheme } from "next-themes"
import { DEFAULT_PALETTE, PALETTE_STORAGE_KEY, isPaletteId, palettes, type PaletteId } from "@/lib/palettes"
import { cn } from "@/lib/utils"

function applyPalette(id: PaletteId) {
  const root = document.documentElement
  if (id === DEFAULT_PALETTE) root.removeAttribute("data-palette")
  else root.setAttribute("data-palette", id)
}

export function PaletteSwitcher() {
  const { resolvedTheme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState<PaletteId>(DEFAULT_PALETTE)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const attr = document.documentElement.getAttribute("data-palette")
    setCurrent(isPaletteId(attr) ? attr : DEFAULT_PALETTE)
  }, [])

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("pointerdown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("pointerdown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  function choose(id: PaletteId) {
    applyPalette(id)
    setCurrent(id)
    try {
      localStorage.setItem(PALETTE_STORAGE_KEY, id)
    } catch {
      // storage unavailable (private mode etc.) — palette still applies for this visit
    }
    // Palettes are light themes; picking one while in dark mode switches back to light.
    if (resolvedTheme === "dark") setTheme("light")
    setOpen(false)
  }

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className="inline-flex size-10 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
      >
        <Palette className="size-[18px]" aria-hidden="true" />
        <span className="sr-only">Choose colour palette</span>
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-60 rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-xl shadow-black/10">
          <p className="px-2.5 pb-1.5 pt-1 text-left text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Colour palette
          </p>
          <div role="radiogroup" aria-label="Colour palette" className="flex flex-col">
            {palettes.map((p) => {
              const active = current === p.id && resolvedTheme !== "dark"
              return (
                <button
                  key={p.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => choose(p.id)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-2.5 py-2 text-left text-sm font-medium transition-colors hover:bg-secondary",
                    active && "bg-secondary",
                  )}
                >
                  <span
                    className="flex size-7 items-center justify-center rounded-full border border-black/10"
                    style={{ background: p.swatch[0] }}
                    aria-hidden="true"
                  >
                    <span className="flex -space-x-1">
                      <span className="size-3 rounded-full ring-1 ring-white" style={{ background: p.swatch[1] }} />
                      <span className="size-3 rounded-full ring-1 ring-white" style={{ background: p.swatch[2] }} />
                    </span>
                  </span>
                  <span className="flex-1">{p.name}</span>
                  {active && <Check className="size-4 text-primary" aria-hidden="true" />}
                </button>
              )
            })}
          </div>
          {resolvedTheme === "dark" && (
            <p className="px-2.5 pb-1 pt-2 text-left text-xs text-muted-foreground">Choosing a palette switches to light mode.</p>
          )}
        </div>
      )}
    </div>
  )
}
