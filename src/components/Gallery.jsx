import { useState } from 'react';
import MediaModal from './MediaModal.jsx';

export default function Gallery({ items, title, intro }) {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="gallery" className="section media-section">
      <div className="section-head">
        <p className="section-kicker">01</p>
        <h2>{title}</h2>
        <p>{intro}</p>
      </div>

      <div className="photo-grid">
        {items.map((item, index) => (
          <button className="photo-tile" key={item.src} type="button" onClick={() => setActiveIndex(index)}>
            <img src={item.src} alt={`Фото ${index + 1}`} loading="lazy" />
            <span>{String(index + 1).padStart(2, '0')}</span>
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <MediaModal
          type="image"
          items={items}
          activeIndex={activeIndex}
          onChange={setActiveIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </section>
  );
}
