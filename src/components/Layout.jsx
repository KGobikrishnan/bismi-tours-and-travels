import { Suspense, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowUpRight, MapPin, Mail } from 'lucide-react';
import { business } from '../config/business';
import { packages } from '../data/packages';

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/packages', 'Tour Packages'],
  ['/services', 'Services'],
  ['/gallery', 'Gallery'],
  ['/contact', 'Contact'],
];

export function Brand({ light = false }) {
  return (
    <Link
      to="/"
      className={'brand ' + (light ? 'brand-light' : '')}
      aria-label={business.name + ' home'}
    >
      <span className="brand-main">
        {business.wordmark}
        <span className="brand-dot">.</span>
      </span>
      <span className="brand-sub">TOURS &amp; TRAVELS</span>
    </Link>
  );
}

export function Layout() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  useEffect(() => {
    const fallback = (event) => {
      const image = event.target;
      if (!(image instanceof HTMLImageElement) || image.dataset.fallback)
        return;
      image.dataset.fallback = 'true';
      image.removeAttribute('srcset');
      image.src = '/images/unavailable.svg';
    };
    document.addEventListener('error', fallback, true);
    return () => document.removeEventListener('error', fallback, true);
  }, []);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className={'site-header ' + (scrolled ? 'scrolled' : '')}>
        <div className="header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map(([path, name]) => (
              <NavLink key={path} to={path} end={path === '/'}>
                {name}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <a
              className="phone-link"
              href={business.phoneHref}
              aria-label={'Call ' + business.phone}
            >
              <Phone size={17} />
            </a>
            <Link
              className="button button-gold header-cta"
              to="/plan-your-trip"
            >
              Plan Your Trip <ArrowUpRight size={16} />
            </Link>
            <button
              className="menu-toggle"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
            {links.map(([path, name]) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                onClick={() => setOpen(false)}
              >
                {name}
              </NavLink>
            ))}
            <Link
              className="button button-gold"
              to="/plan-your-trip"
              onClick={() => setOpen(false)}
            >
              Plan Your Trip <ArrowUpRight size={16} />
            </Link>
            <a href={business.phoneHref}>
              <Phone size={16} /> {business.phone}
            </a>
          </nav>
        )}
      </header>
      <main id="main">
        <Suspense
          fallback={
            <div className="loading" role="status">
              Loading journey…
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Brand light />
          <p className="footer-tagline">{business.tagline}</p>
          <p>
            Personalized journeys, from South Indian hill stations to
            destinations further afield.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          {links.slice(1).map(([path, name]) => (
            <Link key={path} to={path}>
              {name}
            </Link>
          ))}
        </div>
        <div>
          <h3>Popular journeys</h3>
          {packages.slice(0, 5).map((p) => (
            <Link key={p.slug} to={'/packages/' + p.slug}>
              {p.title}
            </Link>
          ))}
          <Link to="/services">Vehicle services</Link>
        </div>
        <div>
          <h3>Get in touch</h3>
          <a href={business.phoneHref}>
            <Phone size={15} /> {business.phone}
          </a>
          <a href={'mailto:' + business.email}>
            <Mail size={15} /> <span>{business.email}</span>
          </a>
          <p className="footer-location">
            <MapPin size={16} /> {business.location}
          </p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {business.name}
        </span>
        <div>
          <Link to="/privacy-policy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/photo-credits">Photo credits</Link>
        </div>
        <span className="concept">Unofficial Redesign Concept</span>
      </div>
    </footer>
  );
}
