import { useEffect, useRef } from 'react'
import { useInView } from '../hooks/useInView'

interface TypewriterTextProps {
  children: string
  className?: string
  speed?: number
}

export default function TypewriterText({ children, className = '', speed = 60 }: TypewriterTextProps) {
  const { ref, inView } = useInView(0.3)
  const spanRef = useRef<HTMLSpanElement>(null)
  const hasStarted = useRef(false)

  useEffect(() => {
    if (!inView || hasStarted.current) return
    hasStarted.current = true

    let i = 0
    const target = children

    const timer = setInterval(() => {
      if (spanRef.current) {
        spanRef.current.textContent = target.slice(0, i + 1)
      }
      i++
      if (i >= target.length) {
        clearInterval(timer)
        spanRef.current?.classList.add('cursor-blink')
      }
    }, speed)

    return () => clearInterval(timer)
  }, [inView, children, speed])

  return (
    <span ref={ref as React.RefObject<HTMLSpanElement>} className={className}>
      <span ref={spanRef} />
    </span>
  )
}
