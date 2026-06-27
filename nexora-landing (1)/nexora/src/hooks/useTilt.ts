import { useEffect, useRef } from 'react'
import VanillaTilt from 'vanilla-tilt'

export function useTilt(options: Record<string, unknown> = {}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.innerWidth < 768) return
    if (!ref.current) return

    VanillaTilt.init(ref.current, {
      max: 8,
      speed: 400,
      glare: true,
      'max-glare': 0.08,
      perspective: 1000,
      scale: 1.02,
      ...options,
    })

    const el = ref.current
    return () => {
      if ((el as HTMLElement & { vanillaTilt?: { destroy: () => void } }).vanillaTilt) {
        (el as HTMLElement & { vanillaTilt?: { destroy: () => void } }).vanillaTilt?.destroy()
      }
    }
  }, [])

  return ref
}
