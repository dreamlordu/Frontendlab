import { useRef, useState } from 'react'

// Adapted from React Bits SpotlightCard (David Haz), MIT + Commons Clause.
export function SpotlightCard({ children, className = '', spotlightColor = 'rgba(99, 102, 241, 0.22)' }) {
  const cardRef = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  const updatePosition = (event) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setPosition({ x: event.clientX - rect.left, y: event.clientY - rect.top })
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={updatePosition}
      onPointerEnter={() => setOpacity(0.75)}
      onPointerLeave={() => setOpacity(0)}
      onFocus={() => setOpacity(0.65)}
      onBlur={() => setOpacity(0)}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{ opacity, background: `radial-gradient(circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 72%)` }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
