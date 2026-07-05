export default function Hero({ content, onParty }) {
  return (
    <section id="top" className="hero section">
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-content">
        <p className="eyebrow">{content.date}</p>
        <h1>{content.heroTitle}</h1>
        <p className="hero-subtitle">{content.heroSubtitle}</p>
        <div className="hero-actions">
          <a className="primary-action" href="#gallery" onClick={onParty}>
            {content.heroButton}
          </a>
          <a className="secondary-action" href="#camera">
            Проверить камеру
          </a>
        </div>
      </div>
      <div className="hero-card" aria-hidden="true">
        <span>18+</span>
        <strong>{content.friendName}</strong>
        <small>уровень хаоса: birthday edition</small>
      </div>
    </section>
  );
}
