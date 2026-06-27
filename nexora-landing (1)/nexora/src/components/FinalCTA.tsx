import { useTilt } from '../hooks/useTilt'
import TypewriterText from './TypewriterText'
import SplitReveal from './SplitReveal'

export default function FinalCTA() {
  const tiltRef = useTilt({ max: 3, glare: true, 'max-glare': 0.04 })

  return (
    <section
      style={{
        padding: '7rem 1.5rem',
        textAlign: 'center',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        ref={tiltRef}
        className="liquid-glass"
        style={{
          maxWidth: '48rem',
          width: '100%',
          borderRadius: '1.5rem',
          padding: 'clamp(3rem, 6vw, 5rem)',
          border: '1px solid rgba(0,210,255,0.1)',
        }}
      >
        <p
          style={{
            fontSize: '0.7rem',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            color: 'var(--cyan)',
            marginBottom: '1.5rem',
          }}
        >
          <TypewriterText>Get started today</TypewriterText>
        </p>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            letterSpacing: '-1.5px',
            lineHeight: 1.1,
            marginBottom: '2.5rem',
            color: 'hsl(0, 0%, 97%)',
          }}
        >
          <SplitReveal>Your AI infrastructure ready in 5 minutes.</SplitReveal>
        </h2>

        <button
          className="liquid-glass animate-glow-pulse"
          style={{
            border: '1px solid rgba(0, 210, 255, 0.5)',
            borderRadius: '999px',
            padding: '1rem 2.5rem',
            color: 'var(--cyan)',
            fontSize: '1rem',
            fontWeight: 500,
            cursor: 'pointer',
            background: 'transparent',
            fontFamily: 'var(--font-body)',
            transition: 'transform 200ms',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          Start Building Free
        </button>
      </div>
    </section>
  )
}
