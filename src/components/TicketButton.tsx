import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function TicketButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      style={{
        background: '#080808',
        padding: '20px 24px 100px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 20,
      }}
    >
      <a
        href="https://www.tickettailor.com"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 16,
          padding: '20px 52px',
          background: hovered ? 'rgba(196,30,58,0.06)' : 'transparent',
          border: `1px solid ${hovered ? 'rgba(196,30,58,0.55)' : 'rgba(196,30,58,0.25)'}`,
          borderRadius: 2,
          cursor: 'pointer',
          textDecoration: 'none',
          transition: 'all 0.4s ease',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Top accent line */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: hovered ? '0%' : '50%',
            right: hovered ? '0%' : '50%',
            height: 1,
            background: 'rgba(196,30,58,0.7)',
            transition: 'left 0.4s ease, right 0.4s ease',
          }}
        />
        <span
          style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(18px, 3vw, 26px)',
            fontWeight: 400,
            letterSpacing: '0.1em',
            color: hovered ? '#e8e3da' : 'rgba(232,227,218,0.75)',
            transition: 'color 0.3s ease',
          }}
        >
          Купить билет
        </span>
        <ArrowRight
          size={18}
          style={{
            color: hovered ? 'rgba(196,30,58,0.9)' : 'rgba(196,30,58,0.5)',
            transform: hovered ? 'translateX(4px)' : 'translateX(0)',
            transition: 'all 0.3s ease',
          }}
        />
        {/* Bottom accent line */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: hovered ? '0%' : '50%',
            right: hovered ? '0%' : '50%',
            height: 1,
            background: 'rgba(196,30,58,0.7)',
            transition: 'left 0.4s ease, right 0.4s ease',
          }}
        />
      </a>
      <p
        style={{
          fontFamily: 'var(--sans)',
          fontSize: 11,
          color: 'rgba(226,221,213,0.18)',
          letterSpacing: '0.15em',
          fontWeight: 300,
        }}
      >
        Ограниченное количество мест
      </p>
    </section>
  );
}
