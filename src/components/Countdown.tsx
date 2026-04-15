import { useEffect, useState } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcTimeLeft(): TimeLeft {
  const target = new Date('2026-10-02T17:00:00');
  const now = new Date();
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n: number) {
  return String(n).padStart(2, '0');
}

const LABELS: Record<string, string> = {
  days: 'Дней',
  hours: 'Часов',
  minutes: 'Минут',
  seconds: 'Секунд',
};

export default function Countdown() {
  const [time, setTime] = useState<TimeLeft>(calcTimeLeft());

  useEffect(() => {
    const id = setInterval(() => setTime(calcTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { key: 'days', val: time.days },
    { key: 'hours', val: time.hours },
    { key: 'minutes', val: time.minutes },
    { key: 'seconds', val: time.seconds },
  ];

  return (
    <section
      style={{
        background: '#080808',
        padding: '100px 24px 80px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        borderTop: '1px solid rgba(226,221,213,0.04)',
      }}
    >
      {/* Section label */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginBottom: 64,
        }}
      >
        <div style={{ width: 24, height: 1, background: 'rgba(196,30,58,0.6)' }} />
        <span
          style={{
            fontFamily: 'var(--sans)',
            fontSize: 10,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'rgba(226,221,213,0.3)',
            fontWeight: 300,
          }}
        >
          До начала события
        </span>
        <div style={{ width: 24, height: 1, background: 'rgba(196,30,58,0.6)' }} />
      </div>

      {/* Timer grid */}
      <div
        style={{
          display: 'flex',
          gap: 'clamp(16px, 4vw, 56px)',
          alignItems: 'center',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {units.map(({ key, val }, i) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 'clamp(16px, 4vw, 56px)' }}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                minWidth: 'clamp(70px, 12vw, 130px)',
              }}
            >
              {/* Number */}
              <div
                style={{
                  fontFamily: 'var(--serif)',
                  fontSize: 'clamp(56px, 10vw, 100px)',
                  fontWeight: 300,
                  lineHeight: 1,
                  color: '#e2ddd5',
                  letterSpacing: '-0.02em',
                  transition: 'color 0.1s ease',
                }}
              >
                {pad(val)}
              </div>
              {/* Bottom accent */}
              <div
                style={{
                  width: '100%',
                  height: 1,
                  background: 'linear-gradient(90deg, transparent, rgba(196,30,58,0.5), transparent)',
                  margin: '10px 0 8px',
                }}
              />
              {/* Label */}
              <span
                style={{
                  fontFamily: 'var(--sans)',
                  fontSize: 10,
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  color: 'rgba(226,221,213,0.3)',
                  fontWeight: 300,
                }}
              >
                {LABELS[key]}
              </span>
            </div>

            {/* Separator */}
            {i < units.length - 1 && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  paddingBottom: 28,
                }}
              >
                <div
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: '50%',
                    background: 'rgba(196,30,58,0.45)',
                  }}
                />
                <div
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: '50%',
                    background: 'rgba(196,30,58,0.45)',
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Date reminder */}
      <p
        style={{
          fontFamily: 'var(--serif)',
          fontSize: 'clamp(14px, 2vw, 18px)',
          fontWeight: 300,
          color: 'rgba(226,221,213,0.2)',
          letterSpacing: '0.1em',
          marginTop: 52,
          fontStyle: 'italic',
        }}
      >
        02.10.2026 · 17:00 – 00:30 Uhr · Eiskeller Hamburg
      </p>
    </section>
  );
}
