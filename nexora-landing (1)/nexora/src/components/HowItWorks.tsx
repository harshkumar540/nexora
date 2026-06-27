import { useInView } from '../hooks/useInView'
import ScrambleText from './ScrambleText'
import SplitReveal from './SplitReveal'

const STEPS = [
  {
    num: '01',
    title: 'Connect your models',
    desc: 'Add any LLM provider via our unified API. OpenAI, Anthropic, Gemini, Mistral, or self-hosted.',
    img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=48&h=48&fit=crop',
  },
  {
    num: '02',
    title: 'Define your routing rules',
    desc: 'Set fallback chains, cost caps, and latency thresholds in a single config file.',
    img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=48&h=48&fit=crop',
  },
  {
    num: '03',
    title: 'Deploy to the edge',
    desc: 'Push to 40+ global regions with one CLI command. Zero downtime deploys.',
    img: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=48&h=48&fit=crop',
  },
  {
    num: '04',
    title: 'Monitor & optimize',
    desc: 'Real-time dashboards, automated alerts, and weekly AI health reports in your inbox.',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=48&h=48&fit=crop',
  },
]

function Step({ step, index }: { step: typeof STEPS[0]; index: number }) {
  const { ref, inView } = useInView(0.2)

  return (
    <>
      <div
        ref={ref}
        style={{
          display: 'flex',
          gap: '1.75rem',
          alignItems: 'flex-start',
          padding: '2rem 0',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateX(0)' : 'translateX(-40px)',
          transition: `opacity 600ms ${index * 0.15}s, transform 600ms ${index * 0.15}s`,
        }}
      >
        {/* Left col */}
        <div
          style={{
            width: '80px',
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '3.5rem',
              lineHeight: 1,
              color: 'var(--cyan)',
              opacity: 0.2,
            }}
          >
            {step.num}
          </span>
          <img
            src={step.img}
            alt=""
            width={48}
            height={48}
            loading="lazy"
            style={{
              borderRadius: '0.5rem',
              filter: 'grayscale(1) opacity(0.6)',
              objectFit: 'cover',
            }}
          />
        </div>

        {/* Right col */}
        <div style={{ paddingTop: '0.5rem' }}>
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.2rem',
              marginBottom: '0.5rem',
              color: 'hsl(0, 0%, 97%)',
            }}
          >
            {step.title}
          </h3>
          <p
            style={{
              fontSize: '0.875rem',
              color: 'hsl(220, 8%, 60%)',
              lineHeight: 1.65,
            }}
          >
            {step.desc}
          </p>
        </div>
      </div>
      {index < STEPS.length - 1 && (
        <div className="dashed-divider" />
      )}
    </>
  )
}

export default function HowItWorks() {
  return (
    <section style={{ padding: '6rem 1.5rem' }}>
      <div style={{ maxWidth: '48rem', margin: '0 auto' }}>
        <p
          style={{
            fontSize: '0.7rem',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            color: 'var(--cyan)',
            marginBottom: '1rem',
          }}
        >
          <ScrambleText>Workflow</ScrambleText>
        </p>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
            letterSpacing: '-1.5px',
            lineHeight: 1.1,
            marginBottom: '3rem',
            color: 'hsl(0, 0%, 97%)',
          }}
        >
          <SplitReveal>From zero to production in minutes</SplitReveal>
        </h2>

        {STEPS.map((step, i) => (
          <Step key={step.num} step={step} index={i} />
        ))}
      </div>
    </section>
  )
}
