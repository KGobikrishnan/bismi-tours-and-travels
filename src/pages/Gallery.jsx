import { useState } from 'react';
import { gallery } from '../data/gallery';
import { PageIntro } from '../components/Shared';
import { GalleryGrid } from '../components/GalleryGrid';
import { Link } from 'react-router-dom';

export default function Gallery() {
  const [category, setCategory] = useState('All');
  const filtered = gallery.filter(
    (item) => category === 'All' || item.category === category,
  );
  return (
    <>
      <PageIntro eyebrow="A VISUAL JOURNAL" title="Travel Experience Gallery">
        Explore landscapes, sacred places, backwaters and road travel through
        illustrative photography.
      </PageIntro>
      <section className="section container">
        <div className="filter-row" aria-label="Gallery categories">
          {['All', 'Hill stations', 'Pilgrimage', 'Backwaters', 'Vehicles'].map(
            (v) => (
              <button
                key={v}
                className={'filter-chip ' + (category === v ? 'selected' : '')}
                aria-pressed={category === v}
                onClick={() => setCategory(v)}
              >
                {v}
              </button>
            ),
          )}
        </div>
        <GalleryGrid key={category} items={filtered} />
        <p className="muted-note">
          Images are illustrative and do not depict the company’s actual fleet
          or operations.{' '}
          <Link className="text-link" to="/photo-credits">
            Photo credits
          </Link>
        </p>
      </section>
    </>
  );
}
