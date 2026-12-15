import { useMemo, useState } from 'react';
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  ChevronRight,
  Check,
} from 'lucide-react';
import { catalog } from '../services/catalog';
import {
  PageIntro,
  PackageCard,
  VehicleCard,
  SectionHeading,
  FinalCTA,
} from '../components/Shared';
import { localDate } from '../utils/planner';

const categories = [
  'All packages',
  'Pilgrimage',
  'Hill stations',
  'Backwaters',
  'Family travel',
  'Customized tours',
];
function matchesCategory(item, category) {
  if (category === 'All packages' || category === 'Customized tours')
    return true;
  if (category === 'Hill stations') return item.category === 'Hill Station';
  if (category === 'Backwaters')
    return item.category === 'Backwaters and Leisure';
  // Family travel is a planning preference, available for all packages.
  if (category === 'Family travel') return true;
  return item.category === category;
}
export function Packages() {
  const [params, setParams] = useSearchParams();
  const category = categories.includes(params.get('category'))
    ? params.get('category')
    : categories[0];
  const query = params.get('q') || '';
  const destination = params.get('destination') || '';
  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };
  const all = catalog.getPackages();
  const destinations = [...new Set(all.flatMap((p) => p.destinations))];
  const filtered = all.filter(
    (p) =>
      matchesCategory(p, category) &&
      (p.title + ' ' + p.destinations.join(' '))
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (!destination || p.destinations.includes(destination)),
  );
  return (
    <>
      <PageIntro eyebrow="THE TRAVEL COLLECTION" title="Tour Packages">
        Discover a collection of journeys across South India, with arrangements
        tailored to your preferences.
      </PageIntro>
      <section className="section container">
        <div className="catalog-toolbar">
          <label className="search-field">
            <Search size={19} />
            <input
              placeholder="Search packages or destinations"
              value={query}
              onChange={(e) => update('q', e.target.value)}
            />
          </label>
          <label className="select-field">
            <span className="sr-only">Filter destination</span>
            <select
              value={destination}
              onChange={(e) => update('destination', e.target.value)}
            >
              <option value="">All destinations</option>
              {destinations.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="filter-row">
          {categories.map((c) => (
            <button
              key={c}
              className={'filter-chip ' + (category === c ? 'selected' : '')}
              aria-pressed={category === c}
              onClick={() => update('category', c === categories[0] ? '' : c)}
            >
              {c}
            </button>
          ))}
        </div>
        <p className="results-count">
          {filtered.length} {filtered.length === 1 ? 'journey' : 'journeys'}{' '}
          found
          {['Family travel', 'Customized tours'].includes(category) &&
            ' · All journeys can be customized for your group'}
        </p>
        {filtered.length ? (
          <div className="card-grid">
            {filtered.map((p) => (
              <PackageCard key={p.slug} item={p} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No journeys found</h2>
            <p>Try another search or clear your filters.</p>
            <button
              className="button button-dark"
              onClick={() => setParams({})}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
      <FinalCTA />
    </>
  );
}
function Breadcrumb({ parent, path, title }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      <ChevronRight size={14} />
      <Link to={path}>{parent}</Link>
      <ChevronRight size={14} />
      <span>{title}</span>
    </nav>
  );
}
function EnquiryPreview({ item }) {
  const navigate = useNavigate();
  const [departure, setDeparture] = useState('');
  const [travellers, setTravellers] = useState('2');
  return (
    <aside className="enquiry-card">
      <div className="eyebrow">
        <span />
        TRIP ENQUIRY
      </div>
      <h2>Request a Quote</h2>
      <p>Share your travel preferences to prepare a personalized enquiry.</p>
      <form
        className="enquiry-form"
        onSubmit={(e) => {
          e.preventDefault();
          const params = new URLSearchParams({
            destination: item.title,
            departure,
            travellers,
          });
          if (item.category === 'Pilgrimage') params.set('type', 'Pilgrimage');
          navigate('/plan-your-trip?' + params.toString());
        }}
      >
        <label className="form-field">
          <span>Preferred departure</span>
          <input
            type="date"
            min={localDate()}
            value={departure}
            onChange={(e) => setDeparture(e.target.value)}
          />
        </label>
        <label className="form-field">
          <span>Travellers</span>
          <select
            value={travellers}
            onChange={(e) => setTravellers(e.target.value)}
          >
            {Array.from({ length: 20 }, (_, i) => (
              <option key={i}>{i + 1}</option>
            ))}
          </select>
        </label>
        <button className="button button-dark">
          Plan this trip <ArrowRight size={17} />
        </button>
      </form>
      <small>Enquiry preview only. No information is sent.</small>
    </aside>
  );
}
export function PackageDetail() {
  const { slug } = useParams();
  const item = catalog.getPackage(slug);
  if (!item) return <NotFound />;
  const enquiry =
    '/plan-your-trip?destination=' + encodeURIComponent(item.title);
  const related = catalog
    .getPackages()
    .filter((p) => p.slug !== slug)
    .sort(
      (a, b) =>
        Number(b.category === item.category) -
        Number(a.category === item.category),
    )
    .slice(0, 3);
  return (
    <>
      <div
        className="detail-hero"
        style={{
          backgroundImage:
            'linear-gradient(0deg,rgba(16,20,17,.75),rgba(16,20,17,.12)),url("' +
            item.image +
            '")',
        }}
      >
        <div className="container">
          <div className="eyebrow">
            <span />
            {item.category}
          </div>
          <h1>{item.title}</h1>
        </div>
      </div>
      <section className="section container detail-layout">
        <div>
          <Breadcrumb
            parent="Tour Packages"
            path="/packages"
            title={item.title}
          />
          <h2>Journey overview</h2>
          <p>{item.detailedDescription}</p>
          <h2>Experience highlights</h2>
          <div className="highlight-list">
            {item.highlights.map((h) => (
              <span key={h}>
                <Check size={16} />
                {h}
              </span>
            ))}
          </div>
          <h2>Trip information</h2>
          <p>
            {item.itinerary} Accommodation, transport, access and inclusions
            require confirmation.
          </p>
          <h2>Frequently asked questions</h2>
          <details>
            <summary>Can I customize this journey?</summary>
            <p>
              Yes. Share your preferred dates, group size and requirements in
              the trip planner.
            </p>
          </details>
          <details>
            <summary>What is included in the quote?</summary>
            <p>
              Inclusions and pricing depend on your requested arrangements and
              need confirmation.
            </p>
          </details>
        </div>
        <EnquiryPreview item={item} />
      </section>
      <section className="section soft-section">
        <div className="container">
          <SectionHeading eyebrow="MORE TO EXPLORE" title="Related Journeys" />
          <div className="card-grid">
            {related.map((p) => (
              <PackageCard key={p.slug} item={p} />
            ))}
          </div>
        </div>
      </section>
      <div className="mobile-detail-cta">
        <Link className="button button-dark" to={enquiry}>
          Request a Quote <ArrowRight size={16} />
        </Link>
      </div>
    </>
  );
}
export function Services() {
  const [category, setCategory] = useState('All');
  const [compare, setCompare] = useState([]);
  const all = catalog.getVehicles();
  const filtered = all.filter(
    (v) => category === 'All' || v.category === category,
  );
  const selected = useMemo(
    () => all.filter((v) => compare.includes(v.slug)),
    [all, compare],
  );
  const toggle = (slug) =>
    setCompare((old) =>
      old.includes(slug) ? old.filter((s) => s !== slug) : [...old, slug],
    );
  return (
    <>
      <PageIntro eyebrow="TRAVEL BY ROAD" title="Travel & Vehicle Services">
        Explore vehicle options for family trips, group journeys and
        personalized travel assistance.
      </PageIntro>
      <section className="section container">
        <div className="filter-row">
          {['All', 'Group', 'Multi-purpose', 'Sedan'].map((c) => (
            <button
              key={c}
              className={'filter-chip ' + (category === c ? 'selected' : '')}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="card-grid">
          {filtered.map((v) => (
            <div key={v.slug}>
              <VehicleCard item={v} />
              <label className="compare-check">
                <input
                  type="checkbox"
                  checked={compare.includes(v.slug)}
                  onChange={() => toggle(v.slug)}
                />{' '}
                Compare {v.title}
              </label>
            </div>
          ))}
        </div>
        {selected.length > 0 && (
          <div className="comparison">
            <h2>Vehicle comparison</h2>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Vehicle</th>
                    <th>Seating</th>
                    <th>Options</th>
                  </tr>
                </thead>
                <tbody>
                  {selected.map((v) => (
                    <tr key={v.slug}>
                      <th>{v.title}</th>
                      <td>{v.seating}</td>
                      <td>{v.air}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button className="text-link" onClick={() => setCompare([])}>
              Clear comparison
            </button>
          </div>
        )}
      </section>
      <FinalCTA />
    </>
  );
}
export function VehicleDetail() {
  const { slug } = useParams();
  const item = catalog.getVehicle(slug);
  if (!item) return <NotFound />;
  return (
    <>
      <PageIntro eyebrow="VEHICLE SERVICES" title={item.title}>
        {item.description}
      </PageIntro>
      <section className="section container detail-layout">
        <div>
          <Breadcrumb parent="Services" path="/services" title={item.title} />
          <img
            className="vehicle-detail-image"
            src={item.image}
            alt={'Illustrative ' + item.title}
          />
          <p className="muted-note">
            Illustrative photograph. This does not represent the company’s
            actual fleet.
          </p>
          <h2>Vehicle information</h2>
          <p>
            {item.seating} · {item.air}
          </p>
          <p>
            Availability and final configuration are subject to confirmation.
          </p>
        </div>
        <aside className="enquiry-card">
          <h2>Enquire about this vehicle</h2>
          <p>Include your route and travel dates in a trip enquiry.</p>
          <Link
            className="button button-dark"
            to={'/plan-your-trip?vehicle=' + encodeURIComponent(item.title)}
          >
            Plan a journey <ArrowRight size={17} />
          </Link>
        </aside>
      </section>
    </>
  );
}
export function NotFound() {
  return (
    <section className="section container empty-state">
      <div className="eyebrow">
        <span />
        404
      </div>
      <h1>Page not found</h1>
      <p>This journey doesn’t seem to be on the map.</p>
      <Link className="button button-dark" to="/">
        Return home <ArrowUpRight size={16} />
      </Link>
    </section>
  );
}
