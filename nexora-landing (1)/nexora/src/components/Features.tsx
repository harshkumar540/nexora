import { useEffect } from 'react'
import { useInView } from '../hooks/useInView'
import { useTilt } from '../hooks/useTilt'
import ScrambleText from './ScrambleText'
import SplitReveal from './SplitReveal'

interface Feature {
  title: string
  desc: string
  icon: string
}

const FEATURES: Feature[] = [
  {
    title: 'Realtime Observability',
    desc: 'Monitor every model call, latency spike, and cost event as it happens — with zero instrumentation overhead.',
    icon: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" fill="none" stroke="#00d2ff" stroke-width="1.5"/>
      <circle cx="16" cy="16" r="4" fill="none" stroke="#00d2ff" stroke-width="1.5"/>
      <circle cx="16" cy="16" r="1.5" fill="#00d2ff"/>
    </svg>`,
  },
  {
    title: 'Intelligent Routing',
    desc: 'Dynamically route requests to the best-performing model based on cost, speed, and task complexity.',
    icon: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polyline points="4,24 11,14 18,18 28,6" stroke="#00d2ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline points="22,6 28,6 28,12" stroke="#00d2ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    title: 'Zero-Trust Security',
    desc: 'End-to-end encryption, RBAC, SOC 2 Type II, and audit logs baked into every API call.',
    icon: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="7" y="14" width="18" height="14" rx="2" fill="none" stroke="#00d2ff" stroke-width="1.5"/>
      <path d="M11 14V10a5 5 0 0 1 10 0v4" stroke="#00d2ff" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="16" cy="21" r="2" fill="#00d2ff"/>
    </svg>`,
  },
  {
    title: 'Model Versioning',
    desc: 'Deploy, rollback, and A/B test model versions without touching your application code.',
    icon: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="12" fill="none" stroke="#00d2ff" stroke-width="1.5"/>
      <circle cx="16" cy="16" r="7" fill="none" stroke="#00d2ff" stroke-width="1"/>
      <circle cx="16" cy="16" r="2.5" fill="#00d2ff"/>
    </svg>`,
  },
  {
    title: 'Edge Inference',
    desc: 'Run inference at the network edge in 40+ regions with <20ms p99 latency worldwide.',
    icon: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="16" y1="26" x2="16" y2="6" stroke="#00d2ff" stroke-width="1.5" stroke-linecap="round"/>
      <polyline points="10,12 16,6 22,12" stroke="#00d2ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M8 20 Q16 14 24 20" stroke="#00d2ff" stroke-width="1" fill="none" opacity="0.6"/>
      <path d="M6 24 Q16 16 26 24" stroke="#00d2ff" stroke-width="0.75" fill="none" opacity="0.35"/>
    </svg>`,
  },
  {
    title: 'Unified SDK',
    desc: 'One SDK. Every major language. OpenAI-compatible API — drop-in for existing projects.',
    icon: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polyline points="10,10 5,16 10,22" stroke="#00d2ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline points="22,10 27,16 22,22" stroke="#00d2ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="19" y1="8" x2="13" y2="24" stroke="#00d2ff" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,
  },
]

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const { ref, inView } = useInView(0.1)
  const tiltRef = useTilt({ max: 8, glare: true, 'max-glare': 0.08 })

  return (
    <div
      ref={el => {
        (ref as React.MutableRefObject<HTMLDivElement | null>).current = el
        ;(tiltRef as React.MutableRefObject<HTMLDivElement | null>).current = el
      }}
      className="liquid-glass"
      style={{
        borderRadius: '1rem',
        padding: '1.75rem',
        border: '1px solid transparent',
        transition: 'border-color 300ms, opacity 600ms, transform 600ms',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(40px)',
        transitionDelay: `${index * 0.1}s`,
        cursor: 'default',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(0, 210, 255, 0.2)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'transparent'
      }}
    >
      <div
        dangerouslySetInnerHTML={{ __html: feature.icon }}
        style={{ marginBottom: '1rem' }}
      />
      <h3
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '1rem',
          marginBottom: '0.625rem',
          color: 'hsl(0, 0%, 97%)',
        }}
      >
        {feature.title}
      </h3>
      <p
        style={{
          fontSize: '0.875rem',
          color: 'hsl(220, 8%, 60%)',
          lineHeight: 1.65,
        }}
      >
        {feature.desc}
      </p>
    </div>
  )
}

export default function Features() {
  return (
    <section
      style={{
        background: 'rgba(9, 11, 15, 0.8)',
        backdropFilter: 'blur(4px)',
        padding: '6rem 1.5rem',
        position: 'relative',
      }}
    >
      {/* bg image */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80)',
          backgroundAttachment: 'fixed',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.03,
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '72rem', margin: '0 auto', position: 'relative' }}>
        <p
          style={{
            fontSize: '0.7rem',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            color: 'var(--cyan)',
            marginBottom: '1rem',
          }}
        >
          <ScrambleText>Platform</ScrambleText>
        </p>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            letterSpacing: '-1.5px',
            lineHeight: 1.1,
            marginBottom: '3.5rem',
            color: 'hsl(0, 0%, 97%)',
          }}
        >
          <SplitReveal>Everything your AI stack needs</SplitReveal>
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
