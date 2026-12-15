import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin, X } from 'lucide-react';

function CardPhoto({ item, alt }) {
  const small = item.image.replace('.webp', '-sm.webp');
  return (
    <img
      src={small}
      srcSet={small + ' 640w, ' + item.image + ' 1280w'}
      sizes="(max-width: 650px) 100vw, (max-width: 900px) 50vw, 33vw"
      alt={alt}
      loading="lazy"
    />
  );
}

export function SectionHeading({ eyebrow, title, children, link, linkText }) {
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow">
          <span />
          {eyebrow}
        </div>
        <h2>{title}</h2>
        {children}
      </div>
      {link && (
        <Link className="text-link" to={link}>
          {linkText} <ArrowRight size={17} />
        </Link>
      )}
    </div>
  );
}
export function PageIntro({ eyebrow, title, children }) {
  return (
    <section className="page-intro">
      <div className="container">
        <div className="eyebrow">
          <span />
          {eyebrow}
        </div>
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </section>
  );
}
export function PackageCard({ item }) {
  return (
    <article className="package-card">
      <Link to={'/packages/' + item.slug} className="card-image">
        <CardPhoto item={item} alt={item.title + ' scenery'} />
      </Link>
      <div className="card-body">
        <div className="card-meta">
          <MapPin size={14} /> {item.category}
        </div>
        <h3>
          <Link to={'/packages/' + item.slug}>{item.title}</Link>
        </h3>
        <p>{item.description}</p>
        <div className="card-actions">
          <Link className="text-link" to={'/packages/' + item.slug}>
            View details <ArrowRight size={15} />
          </Link>
          <Link
            className="small-link"
            to={'/plan-your-trip?destination=' + encodeURIComponent(item.title)}
          >
            Request a Quote <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
export function VehicleCard({ item }) {
  return (
    <article className="package-card vehicle-card">
      <Link to={'/services/' + item.slug} className="card-image">
        <CardPhoto item={item} alt={'Illustrative ' + item.title} />
      </Link>
      <div className="card-body">
        <div className="card-meta">{item.category} · Illustrative photo</div>
        <h3>{item.title}</h3>
        <p>
          {item.seating} · {item.air}
        </p>
        <div className="card-actions">
          <Link className="text-link" to={'/services/' + item.slug}>
            View details <ArrowRight size={15} />
          </Link>
          <Link
            className="small-link"
            to={'/plan-your-trip?vehicle=' + encodeURIComponent(item.title)}
          >
            Enquire <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
export function Dialog({ children, onClose, label, onKeyDown }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-label={label}
      onCancel={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        className="dialog-close"
        onClick={onClose}
        aria-label="Close dialog"
      >
        <X size={22} />
      </button>
      {children}
    </dialog>
  );
}
export function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="container cta-inner">
        <div>
          <div className="eyebrow">
            <span />
            YOUR JOURNEY
          </div>
          <h2>Your Next Journey Starts Here.</h2>
          <p>
            Tell us what you have in mind and build a personalized travel
            enquiry.
          </p>
        </div>
        <div className="cta-buttons">
          <Link className="button button-gold" to="/plan-your-trip">
            Plan Your Trip <ArrowUpRight size={17} />
          </Link>
          <Link className="button button-outline-light" to="/contact">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
