import { useInView } from '../hooks/useInView'
import { useTilt } from '../hooks/useTilt'
import SplitReveal from './SplitReveal'
import GradientFlowText from './GradientFlowText'

interface PricingTier {
  name: string
  badge: string
  badgeStyle?: React.CSSProperties
  badgeClass?: string
  price: string | React.ReactNode
  priceSuffix?: string
  featured?: boolean
  features: string[]
  cta: string
  ctaStyle?: React.CSSProperties
  ctaClass?: string
}

const CHECK = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="7" cy="7" r="6" fill="none" stroke="rgba(0,210,255,0.5)" strokeWidth="1"/>
    <polyline points="4,7 6,9 10,5" stroke="#00d2ff" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

function PricingCard({ tier, index }: { tier: PricingTier; index: number }) {
  const { ref, inView } = useInView(0.1)
  const tiltRef = useTilt({ max: 6, 'max-glare': 0.06 })

  return (
    <div
      ref={el => {
        (ref as React.MutableRefObject<HTMLDivElement | null>).current = el
        ;(tiltRef as React.MutableRefObject<HTMLDivElement | null>).current = el
      }}
      className="liquid-glass"
      style={{
        borderRadius: '1rem',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 600ms ${index * 0.15}s, transform 600ms ${index * 0.15}s`,
        ...(tier.featured
          ? {
              border: '1px solid rgba(0, 210, 255, 0.3)',
              boxShadow: '0 0 30px rgba(0, 210, 255, 0.08)',
            }
          : {}),
      }}
    >
      {/* Badge */}
      <div style={{ marginBottom: '1.5rem' }}>
        <span
          className={tier.featured ? 'liquid-glass animate-glow-pulse' : ''}
          style={{
            display: 'inline-block',
            padding: '0.25rem 0.75rem',
            borderRadius: '999px',
            fontSize: '0.7rem',
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            ...(tier.featured
              ? { color: 'var(--cyan)', border: '1px solid rgba(0,210,255,0.3)' }
              : { color: 'hsl(220, 8%, 55%)', background: 'rgba(255,255,255,0.05)' }),
          }}
        >
          {tier.badge}
        </span>
      </div>

      {/* Tier name */}
      <h3
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: '1.25rem',
          color: 'hsl(0, 0%, 97%)',
          marginBottom: '0.5rem',
        }}
      >
        {tier.name}
      </h3>

      {/* Price */}
      <div style={{ marginBottom: '2rem' }}>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            letterSpacing: '-2px',
            lineHeight: 1,
          }}
        >
          {tier.price}
        </span>
        {tier.priceSuffix && (
          <span style={{ fontSize: '0.875rem', color: 'hsl(220, 8%, 60%)', marginLeft: '0.25rem' }}>
            {tier.priceSuffix}
          </span>
        )}
      </div>

      {/* Features */}
      <ul
        style={{
          listStyle: 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          flex: 1,
          marginBottom: '2rem',
        }}
      >
        {tier.features.map(f => (
          <li
            key={f}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.625rem',
              fontSize: '0.875rem',
              color: 'hsl(220, 8%, 70%)',
            }}
          >
            {CHECK}
            {f}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        style={{
          width: '100%',
          padding: '0.875rem',
          borderRadius: tier.featured ? '999px' : '0.5rem',
          fontSize: '0.9375rem',
          fontWeight: 500,
          fontFamily: 'var(--font-body)',
          cursor: 'pointer',
          transition: 'transform 200ms, background 200ms',
          ...(tier.featured
            ? {
                background: 'var(--cyan)',
                color: 'hsl(220, 18%, 7%)',
                border: 'none',
              }
            : {
                background: 'transparent',
                color: 'hsl(0, 0%, 97%)',
                border: '1px solid hsl(220, 14%, 22%)',
              }),
        }}
        onMouseEnter={e => {
          if (tier.featured) e.currentTarget.style.transform = 'scale(1.03)'
          else e.currentTarget.style.borderColor = 'rgba(0,210,255,0.3)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'scale(1)'
          if (!tier.featured) e.currentTarget.style.borderColor = 'hsl(220, 14%, 22%)'
        }}
      >
        {tier.cta}
      </button>
    </div>
  )
}

export default function Pricing() {
  const tiers: PricingTier[] = [
    {
      name: 'Starter',
      badge: 'Free forever',
      price: <GradientFlowText>$0</GradientFlowText>,
      priceSuffix: '/mo',
      features: ['1M API calls/mo', '3 model providers', 'Community support', 'Basic analytics'],
      cta: 'Start Free',
    },
    {
      name: 'Growth',
      badge: 'Most Popular',
      price: <GradientFlowText>$149</GradientFlowText>,
      priceSuffix: '/mo',
      featured: true,
      features: [
        'Everything in Starter',
        '50M API calls/mo',
        'Unlimited providers',
        'Priority support',
        'Full observability',
        'Edge inference',
      ],
      cta: 'Start 14-day Trial',
    },
    {
      name: 'Enterprise',
      badge: 'Custom',
      price: <span style={{ color: 'hsl(0, 0%, 97%)' }}>Custom</span>,
      features: [
        'Unlimited everything',
        'Dedicated infra',
        'SLA guarantee',
        'HIPAA / SOC 2',
        'Onboarding engineer',
      ],
      cta: 'Talk to Sales',
    },
  ]

  return (
    <section style={{ padding: '6rem 1.5rem' }}>
      <div style={{ maxWidth: '60rem', margin: '0 auto', textAlign: 'center' }}>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
            letterSpacing: '-1.5px',
            marginBottom: '1rem',
            color: 'hsl(0, 0%, 97%)',
          }}
        >
          <SplitReveal>Simple, transparent pricing</SplitReveal>
        </h2>

        <p
          style={{
            fontSize: '0.9375rem',
            color: 'hsl(220, 8%, 60%)',
            marginBottom: '3.5rem',
          }}
        >
          Start free. Scale as you grow. No hidden fees, no vendor lock-in.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1.25rem',
            alignItems: 'stretch',
            textAlign: 'left',
          }}
        >
          {tiers.map((tier, i) => (
            <PricingCard key={tier.name} tier={tier} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
