import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';

const Catalog = (name) =>
  lazy(() =>
    import('./pages/CatalogPages').then((m) => ({ default: m[name] })),
  );
const Info = (name) =>
  lazy(() => import('./pages/InfoPages').then((m) => ({ default: m[name] })));
const Packages = Catalog('Packages');
const PackageDetail = Catalog('PackageDetail');
const Services = Catalog('Services');
const VehicleDetail = Catalog('VehicleDetail');
const NotFound = Catalog('NotFound');
const About = Info('About');
const Contact = Info('Contact');
const Legal = Info('Legal');
const Gallery = lazy(() => import('./pages/Gallery'));
const Planner = lazy(() => import('./pages/Planner'));
const Admin = lazy(() => import('./pages/Admin'));
const Credits = lazy(() => import('./pages/Credits'));

function Metadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const names = {
      '/': 'Travel with Comfort & Trust',
      '/about': 'About',
      '/packages': 'Tour Packages',
      '/services': 'Vehicle Services',
      '/gallery': 'Travel Gallery',
      '/contact': 'Contact',
      '/plan-your-trip': 'Plan Your Trip',
      '/privacy-policy': 'Privacy Policy',
      '/terms': 'Terms of Use',
      '/admin-demo': 'Admin Preview',
      '/photo-credits': 'Photo Credits',
    };
    const segments = pathname.split('/');
    const name =
      names[pathname] ||
      (segments.length === 3 && ['packages', 'services'].includes(segments[1])
        ? segments[2]
            .split('-')
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(' ')
        : 'Page Not Found');
    document.title = name + ' | BISMI Tours & Travels';
    const description =
      name +
      ' — personalized travel experiences. Unofficial BISMI Tours & Travels redesign concept.';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', document.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', description);
  }, [pathname]);
  return null;
}
export default function App() {
  return (
    <BrowserRouter>
      <Metadata />
      <Suspense
        fallback={
          <div className="loading" role="status">
            Loading journey…
          </div>
        }
      >
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="packages" element={<Packages />} />
            <Route path="packages/:slug" element={<PackageDetail />} />
            <Route path="services" element={<Services />} />
            <Route path="services/:slug" element={<VehicleDetail />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="contact" element={<Contact />} />
            <Route path="plan-your-trip" element={<Planner />} />
            <Route path="privacy-policy" element={<Legal type="privacy" />} />
            <Route path="terms" element={<Legal type="terms" />} />
            <Route path="admin-demo" element={<Admin />} />
            <Route path="photo-credits" element={<Credits />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
