import type { CSSProperties } from "react"

/** A few soft paper-rose petals drifting down behind the hero. Decorative only. */
const PETALS = [
  { left: "6%", size: 18, duration: 16, delay: 0, drift: 80, spin: 320, color: "hsl(var(--primary))", opacity: 0.55 },
  { left: "18%", size: 12, duration: 19, delay: 5, drift: -40, spin: -280, color: "#f4b6c2", opacity: 0.7 },
  { left: "34%", size: 16, duration: 14, delay: 9, drift: 60, spin: 400, color: "#f7cfd6", opacity: 0.8 },
  { left: "52%", size: 10, duration: 18, delay: 2, drift: -70, spin: 300, color: "hsl(var(--primary))", opacity: 0.45 },
  { left: "68%", size: 14, duration: 21, delay: 11, drift: 50, spin: -360, color: "#f4b6c2", opacity: 0.65 },
  { left: "82%", size: 20, duration: 17, delay: 7, drift: -60, spin: 420, color: "#f7cfd6", opacity: 0.75 },
  { left: "93%", size: 12, duration: 15, delay: 13, drift: -30, spin: 260, color: "hsl(var(--primary))", opacity: 0.5 },
]

export function Petals() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {PETALS.map((p, i) => (
        <svg
          key={i}
          viewBox="0 0 20 24"
          width={p.size}
          height={p.size * 1.2}
          className="wm-petal absolute -top-8 opacity-0"
          style={
            {
              left: p.left,
              "--wm-duration": `${p.duration}s`,
              "--wm-delay": `${p.delay}s`,
              "--wm-drift": `${p.drift}px`,
              "--wm-spin": `${p.spin}deg`,
              "--wm-petal-opacity": p.opacity,
            } as CSSProperties
          }
        >
          <path d="M10 0C16 5 20 11 18 17c-1.5 4.5-5 7-8 7s-6.5-2.5-8-7C0 11 4 5 10 0Z" fill={p.color} />
        </svg>
      ))}
    </div>
  )
}
