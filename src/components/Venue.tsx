export default function Venue() {
  const features = [
    {
      num: '01',
      title: 'Исторические своды',
      text: 'Подземный ледник XVIII века — место, хранящее в себе сотни лет истории Гамбурга. Кирпичные арки и приглушённый свет создают неповторимую ауру.',
    },
    {
      num: '02',
      title: 'Закрытая атмосфера',
      text: 'Уникальное пространство без посторонних. Только приглашённые гости — именно тот формат, в котором происходит настоящий диалог.',
    },
    {
      num: '03',
      title: 'Люстры и свет',
      text: 'Хрустальные люстры над головой, мягкий тёплый свет — всё продумано так, чтобы вечер запомнился как нечто из другого времени.',
    },
    {
      num: '04',
      title: 'В сердце Гамбурга',
      text: 'Eiskeller Hamburg — одно из самых уникальных мест города. Историческое, эксклюзивное, труднодоступное для широкой публики.',
    },
  ];

  return (
    <section
      style={{
        background: '#080808',
        padding: 'clamp(80px, 10vw, 140px) 24px',
        borderTop: '1px solid rgba(226,221,213,0.04)',
      }}
    >
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        {/* Layout: image left, text right */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'clamp(40px, 6vw, 96px)',
            alignItems: 'start',
          }}
        >
          {/* Left: image */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                aspectRatio: '3/4',
                overflow: 'hidden',
                border: '1px solid rgba(226,221,213,0.05)',
              }}
            >
              <img
                src="https://images.pexels.com/photos/169190/pexels-photo-169190.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt=""
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'grayscale(80%) contrast(115%)',
                  opacity: 0.3,
                  display: 'block',
                }}
              />
            </div>
            {/* Corner accent */}
            <div
              style={{
                position: 'absolute',
                top: -1,
                left: -1,
                width: 32,
                height: 32,
                borderTop: '1px solid rgba(196,30,58,0.5)',
                borderLeft: '1px solid rgba(196,30,58,0.5)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: -1,
                right: -1,
                width: 32,
                height: 32,
                borderBottom: '1px solid rgba(196,30,58,0.5)',
                borderRight: '1px solid rgba(196,30,58,0.5)',
              }}
            />
            {/* Venue label on image */}
            <div
              style={{
                position: 'absolute',
                bottom: 24,
                left: 24,
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--serif)',
                  fontSize: 22,
                  fontWeight: 300,
                  color: 'rgba(226,221,213,0.6)',
                  fontStyle: 'italic',
                  letterSpacing: '0.04em',
                }}
              >
                Eiskeller Hamburg
              </p>
            </div>
          </div>

          {/* Right: text */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 40 }}>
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
                Площадка
              </span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--serif)',
                fontSize: 'clamp(28px, 4vw, 50px)',
                fontWeight: 300,
                lineHeight: 1.2,
                color: '#e2ddd5',
                marginBottom: 48,
                letterSpacing: '-0.01em',
              }}
            >
              Место, достойное
              <br />
              <span style={{ fontStyle: 'italic', color: 'rgba(226,221,213,0.5)' }}>
                этого вечера
              </span>
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {features.map((f, i) => (
                <div
                  key={f.num}
                  style={{
                    padding: '28px 0',
                    borderBottom: i < features.length - 1 ? '1px solid rgba(226,221,213,0.05)' : 'none',
                    display: 'flex',
                    gap: 20,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--serif)',
                      fontSize: 11,
                      color: 'rgba(196,30,58,0.5)',
                      letterSpacing: '0.1em',
                      fontWeight: 400,
                      flexShrink: 0,
                      paddingTop: 3,
                    }}
                  >
                    {f.num}
                  </span>
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--serif)',
                        fontSize: 'clamp(16px, 2vw, 20px)',
                        fontWeight: 400,
                        color: 'rgba(226,221,213,0.8)',
                        marginBottom: 8,
                        letterSpacing: '0.02em',
                      }}
                    >
                      {f.title}
                    </h3>
                    <p
                      style={{
                        fontFamily: 'var(--sans)',
                        fontSize: 13,
                        lineHeight: 1.75,
                        color: 'rgba(226,221,213,0.35)',
                        fontWeight: 300,
                      }}
                    >
                      {f.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
