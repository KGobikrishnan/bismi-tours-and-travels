import { PageIntro } from '../components/Shared';
import attribution from '../../asset-attribution.json';

export default function Credits() {
  return (
    <>
      <PageIntro eyebrow="IMAGE SOURCES" title="Photo Credits">
        Photography is illustrative and does not depict BISMI’s actual fleet or
        operations.
      </PageIntro>
      <section className="section container">
        <div className="credits-grid">
          {Object.entries(attribution).map(([key, photo]) => (
            <article key={key}>
              <img src={'/images/' + key + '-sm.webp'} alt="" loading="lazy" />
              <h2>
                {photo.title
                  .replace(/^File:/, '')
                  .replace(/\.(jpg|jpeg|png)$/i, '')}
              </h2>
              <p>By {photo.author}</p>
              <p>
                <a href={photo.source}>Source</a> ·{' '}
                <a href={photo.licenseUrl}>{photo.license}</a>
              </p>
              <p>
                {photo.changes}. Adapted images retain their respective
                licenses.
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
