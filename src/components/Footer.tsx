import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [btnHovered, setBtnHovered] = useState(false);

  return (
    <footer
      style={{
        background: '#060606',
        borderTop: '1px solid rgba(226,221,213,0.05)',
        padding: 'clamp(64px, 8vw, 100px) 24px 40px',
      }}
    >
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        {/* Top: CTA block */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            paddingBottom: 'clamp(56px, 8vw, 96px)',
            borderBottom: '1px solid rgba(226,221,213,0.04)',
            gap: 32,
          }}
        >
          <p
            style={{
              fontFamily: 'var(--sans)',
              fontSize: 10,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'rgba(196,30,58,0.55)',
              fontWeight: 400,
            }}
          >
            Присоединиться
          </p>
          <h2
            style={{
              fontFamily: 'var(--serif)',
              fontSize: 'clamp(28px, 5vw, 60px)',
              fontWeight: 300,
              color: '#e2ddd5',
              lineHeight: 1.15,
              maxWidth: 600,
              letterSpacing: '-0.01em',
            }}
          >
            Ваше место ждёт
            <br />
            <span style={{ fontStyle: 'italic', color: 'rgba(226,221,213,0.4)' }}>
              02.10.2026
            </span>
          </h2>

          <a
            href="https://www.tickettailor.com"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setBtnHovered(true)}
            onMouseLeave={() => setBtnHovered(false)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 14,
              padding: '18px 44px',
              background: btnHovered ? 'rgba(196,30,58,0.08)' : 'transparent',
              border: `1px solid ${btnHovered ? 'rgba(196,30,58,0.5)' : 'rgba(196,30,58,0.2)'}`,
              borderRadius: 2,
              textDecoration: 'none',
              transition: 'all 0.35s ease',
              cursor: 'pointer',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--serif)',
                fontSize: 20,
                fontWeight: 400,
                letterSpacing: '0.08em',
                color: btnHovered ? '#e8e3da' : 'rgba(232,227,218,0.65)',
                transition: 'color 0.3s ease',
              }}
            >
              Купить билет
            </span>
            <ArrowRight
              size={16}
              style={{
                color: 'rgba(196,30,58,0.65)',
                transform: btnHovered ? 'translateX(3px)' : 'none',
                transition: 'transform 0.3s ease',
              }}
            />
          </a>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            paddingTop: 36,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 20,
          }}
        >
          <div>
            <p
              style={{
                fontFamily: 'var(--serif)',
                fontSize: 16,
                fontWeight: 300,
                color: 'rgba(226,221,213,0.25)',
                letterSpacing: '0.05em',
              }}
            >
              Investor Hamburg 2026
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <p
              style={{
                fontFamily: 'var(--sans)',
                fontSize: 11,
                color: 'rgba(226,221,213,0.2)',
                letterSpacing: '0.1em',
                fontWeight: 300,
              }}
            >
              Eiskeller Hamburg
            </p>
            <p
              style={{
                fontFamily: 'var(--sans)',
                fontSize: 11,
                color: 'rgba(226,221,213,0.12)',
                letterSpacing: '0.08em',
                fontWeight: 300,
              }}
            >
              02.10.2026 · 17:00 – 00:30 Uhr
            </p>
          </div>

          <p
            style={{
              fontFamily: 'var(--sans)',
              fontSize: 10,
              color: 'rgba(226,221,213,0.12)',
              fontWeight: 300,
              letterSpacing: '0.05em',
            }}
          >
            © 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
