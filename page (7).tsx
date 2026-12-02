import type { Metadata } from "next"
import { PresentationDeck } from "@/components/presentation-deck"

export const metadata: Metadata = {
  title: "Presentation",
  description: "A slide-style presentation of Nandan P Menon's portfolio.",
}

export default function PresentPage() {
  return <PresentationDeck />
}
