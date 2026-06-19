import { useEffect } from 'react'
import { gsap } from 'gsap'

// Reusable GSAP hook: verilen ref icindeki elemanlara fade-up animasyonu uygular.
export function useGsapFade(ref, options = {}) {
  useEffect(() => {
    if (!ref.current) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { autoAlpha: 0, y: options.y ?? 20 },
        {
          autoAlpha: 1,
          y: 0,
          duration: options.duration ?? 0.55,
          stagger: options.stagger ?? 0,
          ease: options.ease ?? 'power2.out',
        },
      )
    }, ref)

    return () => ctx.revert()
  }, [ref, options.duration, options.ease, options.stagger, options.trigger, options.y])
}
