import { ReactNode } from 'react'

interface GradientFlowTextProps {
  children: ReactNode
  className?: string
}

export default function GradientFlowText({ children, className = '' }: GradientFlowTextProps) {
  return (
    <span className={`gradient-flow-text ${className}`}>
      {children}
    </span>
  )
}
