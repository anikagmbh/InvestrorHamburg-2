import { useEffect, useRef, useState } from 'react';
import { Play, X } from 'lucide-react';

export default function Hero() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const waveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: '#080808',
      }}
    >
      {/* Atmospheric background image */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'url(https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
          opacity: 0.18,
          filter: 'grayscale(60%) contrast(110%)',
        }}
      />

      {/* Deep gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(8,8,8,0.6) 0%, rgba(8,8,8,0.35) 40%, rgba(8,8,8,0.75) 80%, #080808 100%)',
        }}
      />

      {/* Radial vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 30%, rgba(8,8,8,0.7) 100%)',
        }}
      />

      {/* Light wave sweep */}
      <div
        ref={waveRef}
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-50%',
            left: 0,
            width: '30%',
            height: '200%',
            background:
              'linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.018) 40%, rgba(255,255,255,0.03) 50%, rgba(255,255,255,0.018) 60%, transparent 100%)',
            animation: 'lightWave 9s ease-in-out 1.5s infinite',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '-50%',
            left: 0,
            width: '18%',
            height: '200%',
            background:
              'linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.012) 40%, rgba(255,255,255,0.022) 50%, rgba(255,255,255,0.012) 60%, transparent 100%)',
            animation: 'lightWave 9s ease-in-out 5s infinite',
          }}
        />
      </div>

      {/* Top label */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          opacity: loaded ? 1 : 0,
          transition: 'opacity 1.2s ease 0.3s',
          whiteSpace: 'nowrap',
        }}
      >
        <div style={{ width: 32, height: 1, background: 'rgba(196,30,58,0.6)' }} />
        <span
          style={{
            fontFamily: 'var(--sans)',
            fontSize: 11,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'rgba(226,221,213,0.45)',
            fontWeight: 300,
          }}
        >
          Гамбург · 2026
        </span>
        <div style={{ width: 32, height: 1, background: 'rgba(196,30,58,0.6)' }} />
      </div>

      {/* Central content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          padding: '0 24px',
          maxWidth: 900,
        }}
      >
        {/* Pre-title */}
        <p
          style={{
            fontFamily: 'var(--sans)',
            fontSize: 11,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'rgba(196,30,58,0.8)',
            marginBottom: 28,
            fontWeight: 400,
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.9s ease 0.5s, transform 0.9s ease 0.5s',
          }}
        >
          Эксклюзивное инвестиционное мероприятие
        </p>

        {/* Main title */}
        <h1
          style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(48px, 9vw, 110px)',
            fontWeight: 300,
            letterSpacing: '-0.01em',
            lineHeight: 1.0,
            color: '#e8e3da',
            marginBottom: 8,
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 1s ease 0.7s, transform 1s ease 0.7s',
          }}
        >
          Investor
        </h1>
        <h1
          style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(48px, 9vw, 110px)',
            fontWeight: 300,
            letterSpacing: '-0.01em',
            lineHeight: 1.0,
            color: '#e8e3da',
            marginBottom: 32,
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 1s ease 0.85s, transform 1s ease 0.85s',
          }}
        >
          Hamburg <span style={{ fontStyle: 'italic', color: 'rgba(232,227,218,0.65)' }}>2026</span>
        </h1>

        {/* Accent divider */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            marginBottom: 32,
            opacity: loaded ? 1 : 0,
            transition: 'opacity 1s ease 1.1s',
          }}
        >
          <div
            style={{
              height: 1,
              width: 80,
              background: 'linear-gradient(90deg, transparent, rgba(196,30,58,0.7))',
            }}
          />
          <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(196,30,58,0.7)' }} />
          <div
            style={{
              height: 1,
              width: 80,
              background: 'linear-gradient(90deg, rgba(196,30,58,0.7), transparent)',
            }}
          />
        </div>

        {/* Date & location */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            marginBottom: 48,
            opacity: loaded ? 1 : 0,
            transition: 'opacity 1s ease 1.2s',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--serif)',
              fontSize: 'clamp(18px, 3vw, 26px)',
              fontWeight: 300,
              letterSpacing: '0.06em',
              color: 'rgba(226,221,213,0.75)',
            }}
          >
            02.10.2026 &nbsp;·&nbsp; 17:00 – 00:30 Uhr
          </p>
          <p
            style={{
              fontFamily: 'var(--sans)',
              fontSize: 12,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(226,221,213,0.35)',
              fontWeight: 300,
            }}
          >
            Eiskeller Hamburg
          </p>
        </div>

        {/* Video play button */}
        <div
          style={{
            opacity: loaded ? 1 : 0,
            transition: 'opacity 1s ease 1.4s',
          }}
        >
          <button
            onClick={() => setVideoOpen(true)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              padding: '14px 28px',
              background: 'transparent',
              border: '1px solid rgba(226,221,213,0.12)',
              borderRadius: 2,
              cursor: 'pointer',
              color: 'rgba(226,221,213,0.6)',
              fontFamily: 'var(--sans)',
              fontSize: 11,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              fontWeight: 300,
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(196,30,58,0.4)';
              (e.currentTarget as HTMLButtonElement).style.color = 'rgba(226,221,213,0.85)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(226,221,213,0.12)';
              (e.currentTarget as HTMLButtonElement).style.color = 'rgba(226,221,213,0.6)';
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                border: '1px solid rgba(196,30,58,0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Play size={10} fill="currentColor" style={{ color: 'rgba(196,30,58,0.8)', marginLeft: 2 }} />
            </div>
            Атмосфера вечера
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: 36,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          opacity: loaded ? 1 : 0,
          transition: 'opacity 1s ease 2s',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--sans)',
            fontSize: 9,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'rgba(226,221,213,0.2)',
          }}
        >
          Прокрутить
        </span>
        <div
          style={{
            width: 1,
            height: 40,
            background: 'linear-gradient(180deg, rgba(196,30,58,0.6), transparent)',
            animation: 'scrollBounce 2.5s ease-in-out infinite',
          }}
        />
      </div>

      {/* Video modal */}
      {videoOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(4,4,4,0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'fadeIn 0.3s ease',
          }}
          onClick={() => setVideoOpen(false)}
        >
          <button
            onClick={() => setVideoOpen(false)}
            style={{
              position: 'absolute',
              top: 24,
              right: 24,
              background: 'transparent',
              border: '1px solid rgba(226,221,213,0.15)',
              borderRadius: 2,
              padding: 10,
              cursor: 'pointer',
              color: 'rgba(226,221,213,0.5)',
              display: 'flex',
            }}
          >
            <X size={16} />
          </button>
          <div
            style={{
              width: '90vw',
              maxWidth: 960,
              aspectRatio: '16/9',
              background: '#0d0d0d',
              border: '1px solid rgba(226,221,213,0.06)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
            }}
            onClick={e => e.stopPropagation()}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                border: '1px solid rgba(196,30,58,0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Play size={18} fill="rgba(196,30,58,0.7)" style={{ color: 'rgba(196,30,58,0.7)', marginLeft: 3 }} />
            </div>
            <p
              style={{
                fontFamily: 'var(--serif)',
                fontSize: 18,
                fontWeight: 300,
                letterSpacing: '0.08em',
                color: 'rgba(226,221,213,0.4)',
                fontStyle: 'italic',
              }}
            >
              Видео скоро появится
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
