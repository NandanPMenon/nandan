// Woven-thread graphics for Team LOOM. Colours come from the active palette, so they adapt to
// every light palette and dark mode.

export const threadColors = [
  "var(--primary)",
  "var(--terracotta)",
  "color-mix(in oklab, var(--primary) 55%, var(--background))",
  "var(--terracotta-soft)",
  "color-mix(in oklab, var(--foreground) 55%, var(--background))",
  "color-mix(in oklab, var(--primary) 50%, var(--terracotta))",
]

function wavePath(i: number, count: number, width: number, height: number) {
  const mid = height / 2
  const amp = height * 0.34
  const wavelength = width / 2.5
  const phase = (i / count) * Math.PI * 2
  const pts: string[] = []
  for (let x = 0; x <= width; x += 8) {
    const y = mid + amp * Math.sin((x / wavelength) * Math.PI * 2 + phase)
    pts.push(`${x === 0 ? "M" : "L"}${x},${y.toFixed(1)}`)
  }
  return pts.join(" ")
}

/** Six threads crossing over and under each other; they draw in on load. */
export function WeaveBand({ className }: { className?: string }) {
  const W = 1200
  const H = 120
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      {threadColors.map((c, i) => (
        <path
          key={i}
          d={wavePath(i, threadColors.length, W, H)}
          pathLength={1}
          fill="none"
          stroke={c}
          strokeWidth={3}
          strokeLinecap="round"
          className="thread-draw"
          style={{ animationDelay: `${i * 140}ms` }}
        />
      ))}
    </svg>
  )
}

/** A short single thread used under each member's name. */
export function ThreadMark({ color, seed = 0 }: { color: string; seed?: number }) {
  const W = 120
  const H = 14
  const d = Array.from({ length: 16 }, (_, k) => {
    const x = (k / 15) * W
    const y = H / 2 + 4.5 * Math.sin((x / W) * Math.PI * 4 + seed)
    return `${k === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`
  }).join(" ")
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-3.5 w-24" aria-hidden="true" focusable="false">
      <path d={d} fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" />
    </svg>
  )
}
