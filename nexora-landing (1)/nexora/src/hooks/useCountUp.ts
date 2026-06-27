import { useEffect, useRef, useState } from 'react'

export function useCountUp(target: number, duration = 2000, trigger = false) {
  const [count, setCount] = useState(0)
  const [bouncing, setBouncing] = useState(false)
  const hasRun = useRef(false)

  useEffect(() => {
    if (!trigger || hasRun.current) return
    hasRun.current = true

    const start = performance.now()

    const step = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))

      if (progress < 1) {
        requestAnimationFrame(step)
      } else {
        setBouncing(true)
        setTimeout(() => setBouncing(false), 400)
      }
    }

    requestAnimationFrame(step)
  }, [trigger, target, duration])

  return { count, bouncing }
}
