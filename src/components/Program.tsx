const items = [
  {
    time: '17:00',
    title: 'Открытие вечера',
    text: 'Регистрация гостей. Приветственный коктейль в атмосфере исторических сводов Eiskeller Hamburg.',
  },
  {
    time: '18:00',
    title: 'Нетворкинг-сессия',
    text: 'Живой обмен опытом. Камерные разговоры в небольших группах. Именно здесь начинаются лучшие партнёрства.',
  },
  {
    time: '19:30',
    title: 'Основная программа',
    text: 'Выступления ключевых спикеров. Актуальные темы: инвестиционные стратегии, рынки, возможности.',
  },
  {
    time: '21:30',
    title: 'Ужин и общение',
    text: 'Изысканный ужин. Неформальный диалог. Пространство для тех разговоров, которые меняют курс.',
  },
  {
    time: '23:00',
    title: 'Закрытая часть',
    text: 'Завершение официальной программы. Живая музыка. Продолжение для тех, кто остаётся до 00:30.',
  },
];

export default function Program() {
  return (
    <section
      style={{
        background: '#0c0c0b',
        padding: 'clamp(80px, 10vw, 140px) 24px',
        borderTop: '1px solid rgba(226,221,213,0.04)',
      }}
    >
      <div style={{ maxWidth: 780, margin: '0 auto' }}>
        {/* Label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 56 }}>
          <div style={{ width: 32, height: 1, background: 'rgba(196,30,58,0.55)' }} />
          <span
            style={{
              fontFamily: 'var(--sans)',
              fontSize: 10,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'rgba(196,30,58,0.65)',
              fontWeight: 400,
            }}
          >
            Программа
          </span>
        </div>

        <h2
          style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(30px, 4.5vw, 56px)',
            fontWeight: 300,
            lineHeight: 1.15,
            color: '#e2ddd5',
            marginBottom: 64,
            letterSpacing: '-0.01em',
          }}
        >
          Один вечер.
          <br />
          <span style={{ fontStyle: 'italic', color: 'rgba(226,221,213,0.45)' }}>
            Пять глав.
          </span>
        </h2>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div
            style={{
              position: 'absolute',
              left: 52,
              top: 0,
              bottom: 0,
              width: 1,
              background: 'linear-gradient(180deg, rgba(196,30,58,0.25), rgba(196,30,58,0.08), transparent)',
            }}
          />

          {items.map((item, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                gap: 32,
                paddingBottom: i < items.length - 1 ? 48 : 0,
                position: 'relative',
              }}
            >
              {/* Time */}
              <div
                style={{
                  flexShrink: 0,
                  width: 52,
                  textAlign: 'right',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--serif)',
                    fontSize: 13,
                    fontWeight: 400,
                    color: 'rgba(196,30,58,0.6)',
                    letterSpacing: '0.05em',
                  }}
                >
                  {item.time}
                </span>
              </div>

              {/* Dot */}
              <div
                style={{
                  position: 'absolute',
                  left: 48,
                  top: 4,
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  border: '1px solid rgba(196,30,58,0.4)',
                  background: '#0c0c0b',
                  zIndex: 1,
                }}
              />

              {/* Content */}
              <div style={{ paddingLeft: 16 }}>
                <h3
                  style={{
                    fontFamily: 'var(--serif)',
                    fontSize: 'clamp(16px, 2.2vw, 22px)',
                    fontWeight: 400,
                    color: 'rgba(226,221,213,0.82)',
                    marginBottom: 8,
                    letterSpacing: '0.02em',
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--sans)',
                    fontSize: 13,
                    lineHeight: 1.75,
                    color: 'rgba(226,221,213,0.3)',
                    fontWeight: 300,
                    maxWidth: 480,
                  }}
                >
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div
          style={{
            marginTop: 72,
            padding: '28px 32px',
            border: '1px solid rgba(226,221,213,0.05)',
            borderLeft: '2px solid rgba(196,30,58,0.3)',
            background: 'rgba(255,255,255,0.015)',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--serif)',
              fontSize: 'clamp(14px, 1.8vw, 18px)',
              fontWeight: 300,
              fontStyle: 'italic',
              color: 'rgba(226,221,213,0.45)',
              lineHeight: 1.7,
            }}
          >
            Программа носит ориентировочный характер и может быть скорректирована. Следите за обновлениями.
          </p>
        </div>
      </div>
    </section>
  );
}
