import { useEffect, useRef } from 'react'
import { useInView } from '../hooks/useInView'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$'

interface ScrambleTextProps {
  children: string
  className?: string
  triggerOnMount?: boolean
}

export default function ScrambleText({ children, className = '', triggerOnMount = false }: ScrambleTextProps) {
  const { ref, inView } = useInView(0.3)
  const spanRef = useRef<HTMLSpanElement>(null)
  const hasRun = useRef(false)

  const scramble = () => {
    if (hasRun.current) return
    hasRun.current = true

    const target = children
    const duration = 800
    const interval = 30
    const steps = duration / interval
    let frame = 0

    const timer = setInterval(() => {
      const progress = frame / steps
      let result = ''
      for (let i = 0; i < target.length; i++) {
        if (target[i] === ' ') {
          result += ' '
        } else if (i / target.length < progress) {
          result += target[i]
        } else {
          result += CHARS[Math.floor(Math.random() * CHARS.length)]
        }
      }
      if (spanRef.current) {
        spanRef.current.textContent = result
      }
      frame++
      if (frame > steps) {
        clearInterval(timer)
        if (spanRef.current) spanRef.current.textContent = target
      }
    }, interval)
  }

  useEffect(() => {
    if (triggerOnMount) {
      setTimeout(scramble, 200)
    }
  }, [])

  useEffect(() => {
    if (inView && !triggerOnMount) scramble()
  }, [inView])

  return (
    <span ref={ref as React.RefObject<HTMLSpanElement>} className={className}>
      <span ref={spanRef}>{children}</span>
    </span>
  )
}
