import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Adapted from React Bits AnimatedContent (David Haz), MIT + Commons Clause.
export function AnimatedContent({
  children,
  distance = 36,
  direction = 'vertical',
  reverse = false,
  duration = 0.65,
  ease = 'power3.out',
  delay = 0,
  threshold = 0.12,
  className = '',
}) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(element, { clearProps: 'all', visibility: 'visible' })
      return undefined
    }

    const axis = direction === 'horizontal' ? 'x' : 'y'
    const offset = reverse ? -distance : distance
    gsap.set(element, { [axis]: offset, opacity: 0, visibility: 'visible' })

    const animation = gsap.to(element, {
      [axis]: 0,
      opacity: 1,
      duration,
      delay,
      ease,
      paused: true,
    })

    const trigger = ScrollTrigger.create({
      trigger: element,
      start: `top ${(1 - threshold) * 100}%`,
      once: true,
      onEnter: () => animation.play(),
    })

    return () => {
      trigger.kill()
      animation.kill()
    }
  }, [delay, direction, distance, duration, ease, reverse, threshold])

  return <div ref={ref} className={`invisible ${className}`}>{children}</div>
}
