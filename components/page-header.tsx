export function PageHeader({
  eyebrow,
  title,
  accent,
  intro,
}: {
  eyebrow: string
  title: string
  accent?: string
  intro?: string
}) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-10 pt-16 sm:px-8 sm:pt-20">
      <p className="text-left text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">{eyebrow}</p>
      <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.08] sm:text-5xl md:text-6xl">
        {title}
        {accent && (
          <>
            {" "}
            <span className="font-serif font-normal italic text-primary">{accent}</span>
          </>
        )}
      </h1>
      {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>}
    </section>
  )
}

export function SectionHeading({ eyebrow, title, id }: { eyebrow?: string; title: string; id?: string }) {
  return (
    <div className="mb-8">
      {eyebrow && (
        <p className="text-left text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">{eyebrow}</p>
      )}
      <h2 id={id} className="mt-2 text-2xl font-bold sm:text-3xl">
        {title}
      </h2>
    </div>
  )
}
