import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Compass,
  Users,
  ShieldCheck,
} from 'lucide-react';
import { business } from '../config/business';
import { PageIntro, FinalCTA, SectionHeading } from '../components/Shared';
import { Field, CopyMessage } from './Planner';

export function About() {
  return (
    <>
      <PageIntro eyebrow="ABOUT BISMI" title="Travel with Comfort & Trust">
        Every journey is an opportunity to create memories, discover new
        experiences and travel with peace of mind.
      </PageIntro>
      <section className="section container about-split">
        <div className="about-image">
          <img src="/images/hero-munnar.webp" alt="Munnar tea gardens" />
          <span>MUNNAR · KERALA</span>
        </div>
        <div className="about-copy">
          <div className="eyebrow">
            <span />
            OUR APPROACH
          </div>
          <h2>Thoughtfully planned journeys.</h2>
          <p>
            BISMI Tours &amp; Travels offers personalized travel assistance for
            families, groups and individual travellers. From hill stations and
            pilgrimage routes to international travel planning, we focus on your
            preferences.
          </p>
          <p>Explore more. Travel better. Create memories.</p>
          <Link className="text-link" to="/plan-your-trip">
            Plan your journey <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className="section soft-section">
        <div className="container">
          <SectionHeading eyebrow="TRAVEL PHILOSOPHY" title="What guides us" />
          <div className="reasons-grid">
            {[
              [
                Compass,
                'Personalized planning',
                'Customize destinations and travel arrangements around your needs.',
              ],
              [
                Users,
                'Family & group travel',
                'Consider the different needs of everyone on the journey.',
              ],
              [
                ShieldCheck,
                'Comfort and support',
                'A professional approach to planning and travel assistance.',
              ],
            ].map(([Icon, title, text]) => (
              <div className="reason" key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
export function Contact() {
  const [data, setData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [preview, setPreview] = useState(false);
  const [errors, setErrors] = useState({});
  const update = (key, value) => {
    setData({ ...data, [key]: value });
    setPreview(false);
  };
  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!data.name.trim()) next.name = 'Enter a sample name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      next.email = 'Enter a valid email.';
    if (data.phone && !/^\+?[\d\s()-]{7,20}$/.test(data.phone))
      next.phone = 'Enter a valid phone number.';
    if (!data.message.trim()) next.message = 'Enter your enquiry.';
    setErrors(next);
    setPreview(!Object.keys(next).length);
  };
  return (
    <>
      <PageIntro eyebrow="GET IN TOUCH" title="Contact BISMI">
        Find contact information or prepare an enquiry preview for your next
        journey.
      </PageIntro>
      <section className="section container detail-layout">
        <div className="contact-info">
          <h2>Contact information</h2>
          <a href={business.phoneHref}>
            <Phone />
            <div>
              <small>Phone</small>
              <strong>{business.phone}</strong>
            </div>
          </a>
          <a href={'mailto:' + business.email}>
            <Mail />
            <div>
              <small>Email</small>
              <strong>{business.email}</strong>
            </div>
          </a>
          <div className="contact-location">
            <MapPin />
            <div>
              <small>Location</small>
              <strong>{business.location}</strong>
              <a
                className="text-link"
                href="https://www.google.com/maps/search/?api=1&query=Udumalaipettai%20Municipality%20Tamil%20Nadu"
                target="_blank"
                rel="noreferrer"
              >
                View general location <ArrowRight size={15} />
              </a>
            </div>
          </div>
          <Link className="button button-dark" to="/plan-your-trip">
            Plan Your Trip <ArrowRight size={16} />
          </Link>
        </div>
        <div className="planner-panel">
          <h2>Enquiry preview</h2>
          <p>Use sample details. Nothing is transmitted or saved.</p>
          <form onSubmit={submit} noValidate>
            <div className="form-grid">
              {[
                ['name', 'Name'],
                ['email', 'Email'],
                ['phone', 'Phone (optional)'],
                ['message', 'Your enquiry'],
              ].map(([name, label]) => (
                <Field
                  key={name}
                  name={name}
                  label={label}
                  value={data[name]}
                  onChange={update}
                  error={errors[name]}
                  multiline={name === 'message'}
                  rows={name === 'message' ? 4 : undefined}
                />
              ))}
            </div>
            <div className="form-actions">
              <button className="button button-dark">
                Preview enquiry <ArrowRight size={16} />
              </button>
            </div>
          </form>
          {preview && (
            <div aria-live="polite">
              <h3>Preview only</h3>
              <CopyMessage
                message={[
                  'BISMI enquiry · Demo preview',
                  data.name,
                  data.email,
                  data.phone,
                  data.message,
                ]
                  .filter(Boolean)
                  .join('\n')}
              />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
export function Legal({ type }) {
  const privacy = type === 'privacy';
  return (
    <>
      <PageIntro
        eyebrow="DEMO INFORMATION"
        title={privacy ? 'Privacy Policy' : 'Terms of Use'}
      >
        Draft for client review and approval.
      </PageIntro>
      <section className="section container prose">
        {privacy ? (
          <>
            <h2>Information in this demo</h2>
            <p>
              Trip and contact form entries remain in the current page’s memory.
              This demonstration does not transmit enquiries or store them
              permanently. Refreshing or leaving the page clears the form.
            </p>
            <h2>External links</h2>
            <p>
              Phone, email and map links open external applications or services
              under their own privacy practices. Hosting providers may process
              standard technical request data.
            </p>
          </>
        ) : (
          <>
            <h2>Demonstration purpose</h2>
            <p>
              This unofficial redesign concept illustrates possible travel
              planning features. Package information and vehicle details are
              subject to confirmation. No booking or payment is made here.
            </p>
            <h2>Illustrative content</h2>
            <p>
              Photography is illustrative and may not depict BISMI’s actual
              vehicles or operations. Enquiry previews do not send messages.
            </p>
          </>
        )}
        <h2>Questions</h2>
        <p>
          Contact <a href={'mailto:' + business.email}>{business.email}</a> for
          business enquiries.
        </p>
        <p>
          This draft requires client and legal review before production use.
        </p>
      </section>
    </>
  );
}
