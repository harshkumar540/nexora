import { useEffect, useRef, CSSProperties } from 'react'
import { useInView } from '../hooks/useInView'

interface SplitRevealProps {
  children: string
  className?: string
  style?: CSSProperties
  stagger?: number
}

export default function SplitReveal({ children, className = '', style, stagger = 0.08 }: SplitRevealProps) {
  const { ref, inView } = useInView(0.2)
  const wordsRef = useRef<HTMLSpanElement[]>([])

  const words = children.split(' ')

  useEffect(() => {
    if (!inView) return
    wordsRef.current.forEach((word, i) => {
      if (!word) return
      word.style.animation = `float-up 0.7s ease-out ${i * stagger}s both`
    })
  }, [inView, stagger])

  return (
    <span
      ref={ref as React.RefObject<HTMLSpanElement>}
      className={className}
      style={{ display: 'inline', ...style }}
    >
      {words.map((word, i) => (
        <span
          key={i}
          style={{ display: 'inline-block', overflow: 'hidden', marginRight: '0.25em' }}
        >
          <span
            ref={el => { if (el) wordsRef.current[i] = el }}
            style={{ display: 'inline-block', opacity: 0 }}
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  )
}
