import { memo, useEffect, useState } from 'react'

const NAV_LINKS = ['Platform', 'Solutions', 'Pricing', 'Docs', 'Company']

function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 30,
        transition: 'background 300ms, border-color 300ms',
        ...(scrolled
          ? {
              background: 'rgba(12, 14, 20, 0.85)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              borderBottom: '1px solid hsl(220, 14%, 18%)',
            }
          : {}),
      }}
    >
      <div
        style={{
          maxWidth: '80rem',
          margin: '0 auto',
          padding: '1.4rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '1.35rem',
              letterSpacing: '-0.5px',
              color: 'hsl(0, 0%, 97%)',
            }}
          >
            Nexora™
          </span>
          <span
            className="liquid-glass"
            style={{
              padding: '0.2rem 0.6rem',
              borderRadius: '999px',
              fontSize: '0.65rem',
              fontWeight: 500,
              color: 'var(--cyan)',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            AI-Powered
          </span>
        </div>

        {/* Nav links */}
        <div
          style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}
          className="hidden md:flex"
        >
          {NAV_LINKS.map(link => (
            <a
              key={link}
              href="#"
              style={{
                fontSize: '0.875rem',
                color: 'hsl(220, 8%, 60%)',
                textDecoration: 'none',
                transition: 'color 200ms',
                cursor: 'pointer',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'hsl(0, 0%, 97%)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'hsl(220, 8%, 60%)')}
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button
            style={{
              background: 'none',
              border: 'none',
              color: 'hsl(220, 8%, 60%)',
              fontSize: '0.875rem',
              cursor: 'pointer',
              transition: 'color 200ms',
              padding: '0.4rem 0.75rem',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'hsl(0, 0%, 97%)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'hsl(220, 8%, 60%)')}
          >
            Sign in
          </button>
          <button
            className="liquid-glass animate-glow-pulse"
            style={{
              border: '1px solid rgba(0, 210, 255, 0.4)',
              borderRadius: '999px',
              padding: '0.5rem 1.25rem',
              color: 'var(--cyan)',
              fontSize: '0.875rem',
              fontWeight: 500,
              cursor: 'pointer',
              background: 'transparent',
              transition: 'transform 200ms',
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.03)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            Get Started Free
          </button>
        </div>
      </div>
    </nav>
  )
}

export default memo(Navbar)
