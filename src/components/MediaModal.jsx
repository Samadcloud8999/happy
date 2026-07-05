import { useEffect, useRef } from 'react';

export default function MediaModal({ type, items, activeIndex, onChange, onClose }) {
  const startX = useRef(null);
  const activeItem = items[activeIndex];

  const go = (step) => {
    onChange((activeIndex + step + items.length) % items.length);
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') go(-1);
      if (event.key === 'ArrowRight') go(1);
    };

    document.body.classList.add('modal-open');
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, onClose]);

  const onTouchStart = (event) => {
    startX.current = event.touches[0].clientX;
  };

  const onTouchEnd = (event) => {
    if (startX.current === null) return;
    const delta = event.changedTouches[0].clientX - startX.current;
    if (Math.abs(delta) > 48) go(delta > 0 ? -1 : 1);
    startX.current = null;
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <button className="modal-close" type="button" onClick={onClose} aria-label="Закрыть">
        ×
      </button>
      <button className="modal-arrow left" type="button" onClick={() => go(-1)} aria-label="Назад">
        ‹
      </button>
      <div className="modal-card">
        <div className="modal-media">
          {type === 'image' ? (
            <img src={activeItem.src} alt={activeItem.caption} />
          ) : (
            <video key={activeItem.src} src={activeItem.src} controls autoPlay playsInline />
          )}
        </div>
        <p>{activeItem.caption}</p>
        <span className="modal-count">
          {activeIndex + 1} / {items.length}
        </span>
      </div>
      <button className="modal-arrow right" type="button" onClick={() => go(1)} aria-label="Вперед">
        ›
      </button>
    </div>
  );
}
