import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Dialog } from './Shared';

export function GalleryGrid({ items, compact = false }) {
  const [active, setActive] = useState(null);
  const [touch, setTouch] = useState(null);
  const move = (n) => setActive((i) => (i + n + items.length) % items.length);
  return (
    <>
      <div className={'gallery-grid ' + (compact ? 'gallery-compact' : '')}>
        {items.map((item, index) => (
          <button
            className="gallery-tile"
            key={item.image}
            onClick={() => setActive(index)}
            aria-label={'Open photo: ' + item.title}
          >
            <img src={item.image} alt={item.title} loading="lazy" />
            <span>{item.title}</span>
          </button>
        ))}
      </div>
      {active !== null && items[active] && (
        <Dialog
          label="Photo viewer"
          onClose={() => setActive(null)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') move(1);
            if (e.key === 'ArrowLeft') move(-1);
          }}
        >
          <div
            className="lightbox"
            onTouchStart={(e) => setTouch(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const delta = touch - e.changedTouches[0].clientX;
              if (Math.abs(delta) > 50) move(delta > 0 ? 1 : -1);
              setTouch(null);
            }}
          >
            <img src={items[active].image} alt={items[active].title} />
            <div className="lightbox-bar">
              <button onClick={() => move(-1)} aria-label="Previous photo">
                <ArrowLeft />
              </button>
              <div>
                <strong>{items[active].title}</strong>
                <small>
                  Illustrative photography · {active + 1} / {items.length}
                </small>
              </div>
              <button onClick={() => move(1)} aria-label="Next photo">
                <ArrowRight />
              </button>
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
}
