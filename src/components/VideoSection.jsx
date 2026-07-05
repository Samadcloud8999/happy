import { useState } from 'react';
import MediaModal from './MediaModal.jsx';

export default function VideoSection({ items, title, intro }) {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="videos" className="section media-section video-band">
      <div className="section-head">
        <p className="section-kicker">02</p>
        <h2>{title}</h2>
        <p>{intro}</p>
      </div>

      <div className="video-grid">
        {items.map((item, index) => (
          <button className="video-tile" key={item.src} type="button" onClick={() => setActiveIndex(index)}>
            <video src={item.src} muted playsInline preload="metadata" />
            <span className="play-mark">▶</span>
            <strong>Видео {index + 1}</strong>
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <MediaModal
          type="video"
          items={items}
          activeIndex={activeIndex}
          onChange={setActiveIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </section>
  );
}
