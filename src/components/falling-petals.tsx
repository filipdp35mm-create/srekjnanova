import type { CSSProperties } from 'react'

const petals = Array.from({ length: 26 }, (_, i) => ({
  '--petal-x': `${(i * 37 + 5) % 100}%`,
  '--petal-size': `${14 + ((i * 7) % 16)}px`,
  '--petal-drift': `${((i * 53) % 160) - 80}px`,
  '--petal-delay': `${((i * 29) % 40) / 10}s`,
  '--petal-time': `${6 + ((i * 11) % 5)}s`,
}))

export function FallingPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden motion-reduce:hidden"
    >
      {petals.map((style, i) => (
        <span key={i} className="petal" style={style as CSSProperties} />
      ))}
    </div>
  )
}
