import { useInView } from '../hooks/useInView'
import { useTilt } from '../hooks/useTilt'
import SplitReveal from './SplitReveal'

const TESTIMONIALS = [
  {
    quote: 'We replaced three separate tools with Nexora and cut our infra bill by 40%. The observability alone is worth it.',
    name: 'Sarah Chen',
    role: 'Staff ML Engineer · Veritas AI',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=face',
  },
  {
    quote: 'The routing intelligence is genuinely magic. It picked the right model for each task before we even knew which one to pick.',
    name: 'Marcus Webb',
    role: 'CTO · Fieldwork Labs',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
  },
  {
    quote: 'SOC 2, HIPAA, sub-20ms latency — Nexora was the only platform that checked every box for our enterprise clients.',
    name: 'Priya Nair',
    role: 'Head of Platform · Meridian Health',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=face',
  },
]

function TestimonialCard({ t, index }: { t: typeof TESTIMONIALS[0]; index: number }) {
  const { ref, inView } = useInView(0.1)
  const tiltRef = useTilt({ max: 5, 'max-glare': 0.05 })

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
        display: 'flex',
        flexDirection: 'column',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 600ms ${index * 0.15}s, transform 600ms ${index * 0.15}s`,
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: '4rem',
          lineHeight: 0.8,
          color: 'var(--cyan)',
          opacity: 0.3,
          marginBottom: '1rem',
        }}
      >
        "
      </div>
      <p
        style={{
          fontSize: '0.875rem',
          color: 'hsl(0, 0%, 97%)',
          lineHeight: 1.7,
          fontStyle: 'italic',
          flex: 1,
          marginBottom: '1.5rem',
        }}
      >
        {t.quote}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
        <img
          src={t.avatar}
          alt={t.name}
          width={40}
          height={40}
          loading="lazy"
          style={{ borderRadius: '999px', objectFit: 'cover', flexShrink: 0 }}
        />
        <div>
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '0.875rem',
              color: 'hsl(0, 0%, 97%)',
            }}
          >
            {t.name}
          </p>
          <p style={{ fontSize: '0.75rem', color: 'hsl(220, 8%, 60%)' }}>{t.role}</p>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  return (
    <section
      style={{
        background: 'rgba(220, 220, 220, 0.02)',
        padding: '5rem 1.5rem',
      }}
    >
      <div style={{ maxWidth: '72rem', margin: '0 auto', textAlign: 'center' }}>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
            letterSpacing: '-1.5px',
            marginBottom: '3rem',
            color: 'hsl(0, 0%, 97%)',
          }}
        >
          <SplitReveal>What teams are saying</SplitReveal>
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.25rem',
            textAlign: 'left',
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
