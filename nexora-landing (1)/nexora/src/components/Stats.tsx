import { useInView } from '../hooks/useInView'
import SplitReveal from './SplitReveal'
import GradientFlowText from './GradientFlowText'

const STATS = [
  { value: '4.2B+', label: 'API calls monthly' },
  { value: '99.99%', label: 'Uptime SLA' },
  { value: '<18ms', label: 'Median latency' },
  { value: '4,200+', label: 'Teams worldwide' },
]

export default function Stats() {
  const { ref, inView } = useInView(0.3)

  return (
    <section
      ref={ref}
      className="grid-bg"
      style={{
        padding: '5rem 1.5rem',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '72rem', margin: '0 auto' }}>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
            letterSpacing: '-1px',
            marginBottom: '3.5rem',
            color: 'hsl(0, 0%, 97%)',
          }}
        >
          <SplitReveal>Numbers that matter</SplitReveal>
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '3rem 2rem',
          }}
          className="md:grid-cols-4"
        >
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(30px)',
                transition: `opacity 600ms ${i * 0.12}s, transform 600ms ${i * 0.12}s`,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
                  letterSpacing: '-1.5px',
                  lineHeight: 1,
                  marginBottom: '0.5rem',
                }}
              >
                <GradientFlowText>{stat.value}</GradientFlowText>
              </div>
              <p
                style={{
                  fontSize: '0.875rem',
                  color: 'hsl(220, 8%, 60%)',
                }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
