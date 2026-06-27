import { memo } from 'react'

const FOOTER_LINKS: Record<string, string[]> = {
  Product: ['Platform', 'Edge Inference', 'Observability', 'Routing', 'SDK', 'Pricing'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  Legal: ['Privacy', 'Terms', 'Security', 'GDPR', 'Status'],
}

function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        padding: '3rem 1.5rem 2.5rem',
      }}
    >
      <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
            gap: '3rem 2rem',
            marginBottom: '3rem',
          }}
        >
          {/* Brand */}
          <div>
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.2rem',
                color: 'hsl(0, 0%, 97%)',
                marginBottom: '0.75rem',
              }}
            >
              Nexora™
            </p>
            <img
              src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=120&h=40&fit=crop"
              alt=""
              width={120}
              height={40}
              loading="lazy"
              style={{
                mixBlendMode: 'screen',
                opacity: 0.4,
                display: 'block',
                marginBottom: '0.875rem',
                borderRadius: '0.25rem',
                objectFit: 'cover',
              }}
            />
            <p
              style={{
                fontSize: '0.75rem',
                color: 'hsl(220, 8%, 55%)',
                lineHeight: 1.6,
              }}
            >
              AI infrastructure that scales with your ambition.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <p
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: 'hsl(0, 0%, 80%)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: '1rem',
                }}
              >
                {heading}
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                {links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      style={{
                        fontSize: '0.8125rem',
                        color: 'hsl(220, 8%, 55%)',
                        textDecoration: 'none',
                        transition: 'color 200ms',
                        cursor: 'pointer',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.color = 'hsl(0, 0%, 97%)')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'hsl(220, 8%, 55%)')}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            paddingTop: '1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <p style={{ fontSize: '0.75rem', color: 'hsl(220, 8%, 45%)' }}>
            © 2026 Nexora, Inc. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Status', 'Privacy', 'Terms'].map(link => (
              <a
                key={link}
                href="#"
                style={{
                  fontSize: '0.75rem',
                  color: 'hsl(220, 8%, 45%)',
                  textDecoration: 'none',
                  transition: 'color 200ms',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'hsl(220, 8%, 70%)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'hsl(220, 8%, 45%)')}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default memo(Footer)
