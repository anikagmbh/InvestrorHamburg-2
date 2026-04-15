export default function About() {
  return (
    <section
      style={{
        background: '#0c0c0b',
        padding: 'clamp(80px, 10vw, 140px) 24px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        borderTop: '1px solid rgba(226,221,213,0.04)',
      }}
    >
      <div style={{ maxWidth: 780, width: '100%' }}>
        {/* Section label */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 56,
          }}
        >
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
            О мероприятии
          </span>
        </div>

        {/* Headline */}
        <h2
          style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(32px, 5vw, 60px)',
            fontWeight: 300,
            lineHeight: 1.15,
            color: '#e2ddd5',
            marginBottom: 40,
            letterSpacing: '-0.01em',
          }}
        >
          Вечер, где принимаются
          <br />
          <span style={{ fontStyle: 'italic', color: 'rgba(226,221,213,0.55)' }}>
            судьбоносные решения
          </span>
        </h2>

        {/* Body text */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <p
            style={{
              fontFamily: 'var(--sans)',
              fontSize: 'clamp(14px, 1.6vw, 17px)',
              lineHeight: 1.85,
              color: 'rgba(226,221,213,0.55)',
              fontWeight: 300,
            }}
          >
            Investor Hamburg 2026 — это закрытый вечер для тех, кто уже добился результатов и готов к
            следующему шагу. Здесь встречаются предприниматели, инвесторы и визионеры, которые не ищут
            нетворкинг — они создают партнёрства.
          </p>
          <p
            style={{
              fontFamily: 'var(--sans)',
              fontSize: 'clamp(14px, 1.6vw, 17px)',
              lineHeight: 1.85,
              color: 'rgba(226,221,213,0.55)',
              fontWeight: 300,
            }}
          >
            Один вечер в исторических сводах подземного ледника. Dimmed свет. Отборный круг гостей.
            Разговоры, которые не ведутся на публичных конференциях. Именно в такой атмосфере рождаются
            сделки, о которых потом говорят годами.
          </p>
          <p
            style={{
              fontFamily: 'var(--sans)',
              fontSize: 'clamp(14px, 1.6vw, 17px)',
              lineHeight: 1.85,
              color: 'rgba(226,221,213,0.45)',
              fontWeight: 300,
              fontStyle: 'italic',
            }}
          >
            Количество мест строго ограничено.
          </p>
        </div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            background: 'linear-gradient(90deg, rgba(196,30,58,0.2), rgba(196,30,58,0.05), transparent)',
            marginTop: 56,
          }}
        />
      </div>

      {/* Image mosaic */}
      <div
        style={{
          maxWidth: 780,
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 2,
          marginTop: 40,
        }}
      >
        <div style={{ aspectRatio: '4/3', overflow: 'hidden' }}>
          <img
            src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800"
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'grayscale(70%) contrast(105%)',
              opacity: 0.35,
              display: 'block',
              transition: 'opacity 0.5s ease',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.opacity = '0.55'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.opacity = '0.35'; }}
          />
        </div>
        <div style={{ aspectRatio: '4/3', overflow: 'hidden' }}>
          <img
            src="https://images.pexels.com/photos/1405528/pexels-photo-1405528.jpeg?auto=compress&cs=tinysrgb&w=800"
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'grayscale(70%) contrast(105%)',
              opacity: 0.35,
              display: 'block',
              transition: 'opacity 0.5s ease',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.opacity = '0.55'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.opacity = '0.35'; }}
          />
        </div>
      </div>
    </section>
  );
}
