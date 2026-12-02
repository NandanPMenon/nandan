import { Hero } from "@/components/home/hero"
import { Highlights, About, FeaturedProjects, Explore } from "@/components/home/home-sections"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Highlights />
      <About />
      <FeaturedProjects />
      <Explore />
    </>
  )
}
