"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react"
import type { GalleryPhoto } from "@/lib/content"
import { cn } from "@/lib/utils"

/** Full-screen viewer: Esc closes, arrow keys move between photos, focus returns to the trigger. */
export function Lightbox({
  photos,
  index,
  onClose,
  onIndex,
}: {
  photos: GalleryPhoto[]
  index: number | null
  onClose: () => void
  onIndex: (i: number) => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = index !== null
  const count = photos.length

  const step = useCallback(
    (d: number) => {
      if (index === null) return
      onIndex((index + d + count) % count)
    },
    [index, count, onIndex],
  )

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      previous?.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      else if (e.key === "ArrowRight" && count > 1) step(1)
      else if (e.key === "ArrowLeft" && count > 1) step(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, count, step, onClose])

  if (index === null || typeof document === "undefined") return null
  const photo = photos[index]

  // Portal to <body> so a transformed ancestor (hover lift, entrance animation) can't trap the overlay.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      className="fixed inset-0 z-[100] flex flex-col bg-black/90 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 py-3 text-white/80 sm:px-6">
        <span className="font-display text-sm font-semibold tabular-nums">
          {count > 1 ? `${index + 1} / ${count}` : ""}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="inline-flex size-10 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="size-5" aria-hidden="true" />
          <span className="sr-only">Close photo viewer</span>
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <figure
          key={photo.src}
          className="flex max-h-full flex-col items-center animate-in fade-in zoom-in-95 duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="92vw"
            className="h-auto max-h-[calc(100dvh-11rem)] w-auto max-w-full rounded-lg object-contain shadow-2xl"
          />
          <figcaption className="mt-4 max-w-2xl text-center text-white">
            <span className="block font-display text-base font-semibold">{photo.title}</span>
            <span className="mt-1 block text-center text-sm leading-relaxed text-white/70">{photo.caption}</span>
          </figcaption>
        </figure>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                step(-1)
              }}
              className="absolute left-2 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
              <span className="sr-only">Previous photo</span>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                step(1)
              }}
              className="absolute right-2 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
              <span className="sr-only">Next photo</span>
            </button>
          </>
        )}
      </div>
    </div>,
    document.body,
  )
}

/** A photo thumbnail that opens in the lightbox. Shows the whole photo unless `thumbAspect` is set. */
function Thumb({ photo, onOpen, sizes, className }: { photo: GalleryPhoto; onOpen: () => void; sizes: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn("group relative block w-full overflow-hidden rounded-xl bg-muted text-left", className)}
      style={photo.thumbAspect ? { aspectRatio: photo.thumbAspect } : undefined}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        className={cn(
          "w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]",
          photo.thumbAspect ? "h-full object-cover" : "h-auto",
        )}
        style={photo.focus ? { objectPosition: photo.focus } : undefined}
      />
      <span
        className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        aria-hidden="true"
      />
      <span
        className="absolute bottom-3 right-3 inline-flex size-9 translate-y-1 items-center justify-center rounded-full bg-white/90 text-neutral-900 opacity-0 shadow transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
        aria-hidden="true"
      >
        <Expand className="size-4" />
      </span>
      <span className="sr-only">View larger: {photo.title}</span>
    </button>
  )
}

/** Responsive masonry gallery; columns adapt to how many photos there are. */
export function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const [index, setIndex] = useState<number | null>(null)
  const cols =
    photos.length >= 3 ? "sm:columns-2 lg:columns-3" : photos.length === 2 ? "sm:columns-2" : "max-w-2xl"

  return (
    <>
      <ul className={cn("columns-1 gap-6", cols)}>
        {photos.map((photo, i) => (
          <li
            key={photo.src}
            className="mb-6 break-inside-avoid animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-700"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            <figure className="copy-left overflow-hidden rounded-2xl border border-border bg-card p-2.5 transition-shadow duration-300 hover:shadow-lg hover:shadow-black/5">
              <Thumb
                photo={photo}
                onOpen={() => setIndex(i)}
                sizes={photos.length >= 3 ? "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 640px) 50vw, 100vw"}
              />
              <figcaption className="px-2.5 pb-2 pt-4">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-base font-semibold">{photo.title}</span>
                  {photo.date && <span className="shrink-0 text-xs font-medium text-terracotta">{photo.date}</span>}
                </span>
                <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">{photo.caption}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <Lightbox photos={photos} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </>
  )
}

/** A single photo (e.g. on an event card) that opens full size in the lightbox. */
export function ZoomablePhoto({ photo, sizes, className }: { photo: GalleryPhoto; sizes: string; className?: string }) {
  const [index, setIndex] = useState<number | null>(null)
  return (
    <>
      <Thumb photo={photo} onOpen={() => setIndex(0)} sizes={sizes} className={className} />
      <Lightbox photos={[photo]} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </>
  )
}
