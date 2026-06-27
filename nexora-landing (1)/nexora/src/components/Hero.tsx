import { useParallax } from '../hooks/useParallax'
import ParticleField from './ParticleField'
import ScrambleText from './ScrambleText'
import GlitchText from './GlitchText'

const COMPANIES = ['Veritas AI', 'Fieldwork Labs', 'Meridian', 'Synthos', 'Orbix']

export default function Hero() {
  const videoRef = useParallax(0.15)
  const particleRef = useParallax(0.2)
  const eyebrowRef = useParallax(0.25)
  const h1Ref = useParallax(0.35)
  const subRef = useParallax(0.45)
  const ctaRef = useParallax(0.55)
  const proofRef = useParallax(0.65)

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        paddingTop: '120px',
        paddingBottom: '90px',
        paddingLeft: '1.5rem',
        paddingRight: '1.5rem',
        overflow: 'hidden',
      }}
    >
      {/* Video layer */}
      <div
        ref={videoRef}
        style={{ position: 'absolute', inset: 0, zIndex: 0 }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwlXH07IWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
            type="video/mp4"
          />
        </video>
        {/* Vignette overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0,0,0,0.45)',
          }}
        />
      </div>

      {/* Particle field */}
      <div
        ref={particleRef}
        style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}
      >
        <ParticleField />
      </div>

      {/* Eyebrow */}
      <div
        ref={eyebrowRef}
        style={{ position: 'relative', zIndex: 2, marginBottom: '1.5rem' }}
        className="animate-fade-rise"
      >
        <span
          className="liquid-glass"
          style={{
            display: 'inline-block',
            padding: '0.4rem 1.2rem',
            borderRadius: '999px',
            fontSize: '0.7rem',
            fontWeight: 500,
            color: 'var(--cyan)',
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
          }}
        >
          <ScrambleText triggerOnMount>Intelligent Infrastructure for the AI Era</ScrambleText>
        </span>
      </div>

      {/* H1 */}
      <div
        ref={h1Ref}
        style={{ position: 'relative', zIndex: 2, marginBottom: '1.5rem' }}
        className="animate-fade-rise-delay"
      >
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(2.8rem, 8vw, 88px)',
            lineHeight: 0.92,
            letterSpacing: '-2.5px',
            color: 'hsl(0, 0%, 97%)',
          }}
        >
          <GlitchText as="span">Build what the</GlitchText>
          <br />
          <span
            style={{
              color: 'var(--cyan)',
              textShadow: '0 0 40px rgba(0,210,255,0.4)',
            }}
          >
            <GlitchText as="span">future runs on.</GlitchText>
          </span>
        </h1>
      </div>

      {/* Subtext */}
      <div
        ref={subRef}
        style={{ position: 'relative', zIndex: 2, marginBottom: '2.5rem' }}
        className="animate-fade-rise-delay-2"
      >
        <p
          style={{
            fontSize: 'clamp(0.875rem, 2vw, 1rem)',
            color: 'hsl(220, 8%, 60%)',
            maxWidth: '40rem',
            lineHeight: 1.7,
            margin: '0 auto',
          }}
        >
          We build the infrastructure layer that lets AI teams ship faster, scale smarter,
          and operate with full observability — from prototype to production.
        </p>
      </div>

      {/* CTA group */}
      <div
        ref={ctaRef}
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          gap: '1.25rem',
          alignItems: 'center',
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginBottom: '3rem',
        }}
        className="animate-fade-rise-delay-3"
      >
        <button
          className="liquid-glass animate-glow-pulse"
          style={{
            border: '1px solid rgba(0, 210, 255, 0.5)',
            borderRadius: '999px',
            padding: '0.875rem 2rem',
            color: 'var(--cyan)',
            fontSize: '0.9375rem',
            fontWeight: 500,
            cursor: 'pointer',
            background: 'transparent',
            transition: 'transform 200ms',
            fontFamily: 'var(--font-body)',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          Start Building Free
        </button>
        <button
          style={{
            background: 'none',
            border: 'none',
            color: 'hsl(220, 8%, 60%)',
            fontSize: '0.9375rem',
            cursor: 'pointer',
            fontFamily: 'var(--font-body)',
            transition: 'color 200ms',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.color = 'hsl(0, 0%, 97%)'
            e.currentTarget.style.textDecoration = 'underline'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color = 'hsl(220, 8%, 60%)'
            e.currentTarget.style.textDecoration = 'none'
          }}
        >
          See how it works →
        </button>
      </div>

      {/* Social proof strip */}
      <div
        ref={proofRef}
        style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}
        className="animate-fade-rise-delay-3"
      >
        <p
          style={{
            fontSize: '0.7rem',
            color: 'hsl(220, 8%, 50%)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            marginBottom: '0.875rem',
          }}
        >
          Trusted by 4,200+ engineering teams
        </p>
        <div
          style={{
            display: 'flex',
            gap: '0.625rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          {COMPANIES.map(name => (
            <span
              key={name}
              className="liquid-glass"
              style={{
                padding: '0.3rem 0.875rem',
                borderRadius: '999px',
                fontSize: '0.7rem',
                color: 'hsl(220, 8%, 55%)',
                letterSpacing: '0.04em',
              }}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
