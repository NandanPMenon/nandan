import type { Metadata } from "next"
import { gallery } from "@/lib/content"
import { PageHeader } from "@/components/page-header"
import { GalleryGrid } from "@/components/photo-lightbox"

export const metadata: Metadata = {
  title: "Gallery",
  description: "Moments and experiences from Nandan P Menon's academic journey, events and teamwork.",
}

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Moments &"
        accent="experiences."
        intro="Photographs from my academic journey — events, competitions and the people I have worked alongside. Select any photo to view it in full."
      />
      <section aria-label="Photo gallery" className="mx-auto max-w-6xl px-5 sm:px-8">
        <GalleryGrid photos={gallery} />
      </section>
    </>
  )
}
