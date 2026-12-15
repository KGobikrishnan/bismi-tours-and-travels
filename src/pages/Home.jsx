import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  CalendarDays,
  Users,
  Compass,
  Car,
  ShieldCheck,
  SlidersHorizontal,
  HeartHandshake,
  Globe2,
} from 'lucide-react';
import { packages } from '../data/packages';
import { vehicles } from '../data/vehicles';
import { gallery } from '../data/gallery';
import {
  destinations,
  tripTypes,
  vehicleOptions,
  localDate,
} from '../utils/planner';
import {
  SectionHeading,
  PackageCard,
  VehicleCard,
  FinalCTA,
} from '../components/Shared';
import { GalleryGrid } from '../components/GalleryGrid';

const slides = [
  {
    image: '/images/hero-munnar.webp',
    location: 'Munnar, Kerala',
    position: 'center 53%',
  },
  {
    image: '/images/alleppey.webp',
    location: 'Alleppey, Kerala',
    position: 'center',
  },
  {
    image: '/images/ooty.webp',
    location: 'Ooty, Tamil Nadu',
    position: 'center',
  },
];
const places = [
  ['Munnar', 'munnar', 'Tea gardens & hills', 'munnar'],
  ['Ooty', 'ooty', 'The Nilgiri hills', 'ooty-queen-of-the-nilgiris'],
  ['Kodaikanal', 'kodaikanal', 'Misty mountain escapes', 'kodaikanal'],
  ['Alleppey', 'alleppey', 'Kerala backwaters', 'alleppey-houseboat'],
  [
    'Tirupati',
    'tirupati',
    'Sacred destinations',
    'tirupati-dharmasthala-mookambika',
  ],
  ['Sabarimala', 'sabarimala', 'Pilgrimage journeys', 'sabarimala-temple-tour'],
];
function QuickPlanner() {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    destination: '',
    departure: '',
    travellers: '2',
    type: 'Family',
    vehicle: 'No preference',
  });
  const update = (key, value) => setValues({ ...values, [key]: value });
  return (
    <div className="container quick-wrap">
      <form
        className="quick-planner"
        onSubmit={(e) => {
          e.preventDefault();
          navigate('/plan-your-trip?' + new URLSearchParams(values).toString());
        }}
      >
        <div className="quick-title">
          <span className="quick-icon">
            <Compass size={23} />
          </span>
          <div>
            <strong>Plan a journey</strong>
            <small>Start with a few details</small>
          </div>
        </div>
        <label>
          <span>
            <MapPin size={15} /> Destination
          </span>
          <select
            value={values.destination}
            onChange={(e) => update('destination', e.target.value)}
            required
          >
            <option value="">Select destination</option>
            {destinations.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label>
          <span>
            <CalendarDays size={15} /> Travel date
          </span>
          <input
            type="date"
            min={localDate()}
            value={values.departure}
            onChange={(e) => update('departure', e.target.value)}
            required
          />
        </label>
        <label>
          <span>
            <Users size={15} /> Travellers
          </span>
          <select
            value={values.travellers}
            onChange={(e) => update('travellers', e.target.value)}
          >
            {Array.from({ length: 20 }, (_, i) => (
              <option key={i + 1}>{i + 1}</option>
            ))}
          </select>
        </label>
        <label>
          <span>
            <Compass size={15} /> Trip type
          </span>
          <select
            value={values.type}
            onChange={(e) => update('type', e.target.value)}
          >
            {tripTypes.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label>
          <span>
            <Car size={15} /> Vehicle
          </span>
          <select
            value={values.vehicle}
            onChange={(e) => update('vehicle', e.target.value)}
          >
            {vehicleOptions.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <button
          className="button button-dark"
          type="submit"
          aria-label="Continue to trip planner"
        >
          Continue <ArrowRight size={17} />
        </button>
      </form>
    </div>
  );
}
export default function Home() {
  const [slide, setSlide] = useState(0);
  const move = (delta) =>
    setSlide((slide + delta + slides.length) % slides.length);
  return (
    <>
      <section className="hero" aria-label="Featured travel destinations">
        {slides.map((s, i) => (
          <div
            key={s.location}
            className={'hero-photo ' + (slide === i ? 'current' : '')}
            style={{
              '--photo-large': 'url("' + s.image + '")',
              '--photo-small':
                'url("' + s.image.replace('.webp', '-sm.webp') + '")',
              backgroundPosition: s.position,
            }}
          />
        ))}
        <div className="hero-shade" />
        <div className="container hero-content">
          <div className="eyebrow hero-eyebrow">
            <span /> BISMI TOURS &amp; TRAVELS
          </div>
          <h1>
            Every Journey Deserves
            <br />
            to Be <em>Extraordinary.</em>
          </h1>
          <p>
            Discover beautiful destinations, comfortable journeys and
            personalized travel experiences with BISMI Tours &amp; Travels.
          </p>
          <div className="hero-actions">
            <Link className="button button-gold" to="/packages">
              Explore Packages <ArrowUpRight size={18} />
            </Link>
            <Link className="button button-outline-light" to="/plan-your-trip">
              Plan Your Trip <ArrowRight size={17} />
            </Link>
          </div>
        </div>
        <div className="container hero-bottom">
          <div className="slide-controls">
            <button onClick={() => move(-1)} aria-label="Previous destination">
              <ArrowLeft size={17} />
            </button>
            <span>
              0{slide + 1} <i /> 0{slides.length}
            </span>
            <button onClick={() => move(1)} aria-label="Next destination">
              <ArrowRight size={17} />
            </button>
          </div>
          <div className="hero-location">
            <span className="hero-concept">Unofficial Redesign Concept</span>
            <MapPin size={15} /> {slides[slide].location}
          </div>
        </div>
      </section>
      <QuickPlanner />
      <section className="section container destinations-section">
        <SectionHeading
          eyebrow="EXPLORE SOUTH INDIA"
          title="Popular Destinations"
          link="/packages"
          linkText="Explore all packages"
        />
        <div className="destination-grid">
          {places.map(([name, image, subtitle, slug], i) => (
            <Link
              key={name}
              className="destination-card"
              to={'/packages/' + slug}
            >
              <img
                src={'/images/' + image + '-sm.webp'}
                srcSet={
                  '/images/' +
                  image +
                  '-sm.webp 640w, /images/' +
                  image +
                  '.webp 1280w'
                }
                sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                alt={name + ' scenery'}
                loading="lazy"
              />
              <span className="destination-index">0{i + 1}</span>
              <div className="destination-caption">
                <div>
                  <small>{subtitle}</small>
                  <h3>{name}</h3>
                </div>
                <span className="round-arrow">
                  <ArrowUpRight size={19} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="section soft-section">
        <div className="container">
          <SectionHeading
            eyebrow="CURATED EXPERIENCES"
            title="Featured Tour Packages"
            link="/packages"
            linkText="View all packages"
          />
          <div className="card-grid">
            {packages.map((item) => (
              <PackageCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>
      <section className="section container about-split">
        <div className="about-image">
          <img
            src="/images/alleppey.webp"
            alt="Illustrative Kerala backwaters"
            loading="lazy"
          />
          <span>KERALA · SOUTH INDIA</span>
        </div>
        <div className="about-copy">
          <div className="eyebrow">
            <span /> ABOUT BISMI
          </div>
          <h2>Travel with Comfort &amp; Trust.</h2>
          <p>
            At BISMI Tours &amp; Travels, we believe a memorable journey begins
            with thoughtful planning. We help families and groups explore with
            comfort, from domestic escapes to international travel assistance.
          </p>
          <p>
            Share your preferences and shape a journey around the places and
            experiences that matter to you.
          </p>
          <Link className="text-link" to="/about">
            Discover our approach <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="section soft-section">
        <div className="container">
          <SectionHeading
            eyebrow="TRAVEL BY ROAD"
            title="Vehicle Rental Services"
            link="/services"
            linkText="Explore the fleet"
          />
          <div className="card-grid">
            {vehicles.slice(0, 3).map((item) => (
              <VehicleCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>
      <section className="section container">
        <SectionHeading
          eyebrow="THE BISMI APPROACH"
          title="Why Choose BISMI?"
        />
        <div className="reasons-grid">
          {[
            [
              ShieldCheck,
              'Comfort & care',
              'Travel planning focused on a comfortable, hassle-free journey.',
            ],
            [
              SlidersHorizontal,
              'Customized tours',
              'Shape your route around your dates and preferences.',
            ],
            [
              HeartHandshake,
              'Personal support',
              'Thoughtful assistance from planning through your return.',
            ],
            [
              Users,
              'Family & groups',
              'Travel solutions for families and groups of different sizes.',
            ],
            [
              Globe2,
              'Domestic & international',
              'Assistance for journeys within India and abroad.',
            ],
            [
              Compass,
              'Professional service',
              'A practical, personalized approach to travel planning.',
            ],
          ].map(([Icon, title, desc]) => (
            <div className="reason" key={title}>
              <Icon size={24} />
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section soft-section">
        <div className="container">
          <SectionHeading
            eyebrow="A VISUAL JOURNAL"
            title="Travel Experience Gallery"
            link="/gallery"
            linkText="View gallery"
          />
          <GalleryGrid items={gallery.slice(0, 4)} compact />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
