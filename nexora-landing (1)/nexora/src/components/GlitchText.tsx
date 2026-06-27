import { useEffect, useRef, ElementType, ReactNode } from 'react'

interface GlitchTextProps {
  children: string
  className?: string
  as?: ElementType
}

export default function GlitchText({ children, className = '', as: Tag = 'span' }: GlitchTextProps) {
  const ref = useRef<HTMLElement>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const triggerGlitch = () => {
    const el = ref.current
    if (!el) return
    el.classList.remove('glitching')
    void (el as HTMLElement).offsetWidth // reflow
    el.classList.add('glitching')
    timeoutRef.current = setTimeout(() => {
      el.classList.remove('glitching')
    }, 850)
  }

  useEffect(() => {
    const timer = setTimeout(triggerGlitch, 600)
    return () => {
      clearTimeout(timer)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  return (
    <Tag
      ref={ref}
      className={`glitch-text ${className}`}
      data-text={children}
      onMouseEnter={triggerGlitch}
    >
      {children}
    </Tag>
  )
}
