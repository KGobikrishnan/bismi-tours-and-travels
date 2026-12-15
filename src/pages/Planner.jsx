import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Copy, Pencil } from 'lucide-react';
import { PageIntro } from '../components/Shared';
import {
  destinations,
  tripTypes,
  vehicleOptions,
  localDate,
  validateStep,
  enquiryMessage,
} from '../utils/planner';

export function Field({
  label,
  name,
  value,
  onChange,
  error,
  options,
  multiline,
  ...props
}) {
  const id = 'field-' + name;
  return (
    <label className="form-field" htmlFor={id}>
      <span>{label}</span>
      {options ? (
        <select
          id={id}
          name={name}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? id + '-error' : undefined}
          {...props}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : multiline ? (
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? id + '-error' : undefined}
          {...props}
        />
      ) : (
        <input
          id={id}
          name={name}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? id + '-error' : undefined}
          {...props}
        />
      )}
      {error && (
        <small className="field-error" id={id + '-error'}>
          {error}
        </small>
      )}
    </label>
  );
}
export function CopyMessage({ message }) {
  const [status, setStatus] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setStatus('Copied to clipboard.');
    } catch {
      setStatus('Clipboard unavailable. Select and copy the preview below.');
    }
  };
  return (
    <div className="message-preview">
      <pre tabIndex={0}>{message}</pre>
      <button className="button button-dark" type="button" onClick={copy}>
        <Copy size={16} /> Copy enquiry
      </button>
      <p role="status">{status}</p>
    </div>
  );
}
const steps = [
  'Travel details',
  'Travellers',
  'Preferences',
  'Contact details',
  'Review',
];
export default function Planner() {
  const [params] = useSearchParams();
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [data, setData] = useState(() => ({
    start: '',
    destination: params.get('destination') || '',
    departure: params.get('departure') || '',
    returnDate: '',
    type: tripTypes.includes(params.get('type'))
      ? params.get('type')
      : 'Family',
    adults: String(
      Math.min(100, Math.max(1, Number(params.get('travellers')) || 2)),
    ),
    children: '0',
    vehicle: params.get('vehicle') || 'No preference',
    accommodation: 'No preference',
    budget: '',
    requirements: '',
    name: '',
    phone: '',
    email: '',
    notes: '',
  }));
  const update = (name, value) => {
    setData((old) => ({ ...old, [name]: value }));
    setErrors((old) => ({ ...old, [name]: undefined }));
  };
  const field = (name, label, props = {}) => (
    <Field
      key={name}
      name={name}
      label={label}
      value={data[name]}
      onChange={update}
      error={errors[name]}
      {...props}
    />
  );
  const go = (next) => {
    setErrors({});
    setStep(next);
    document
      .getElementById('planner-form')
      ?.scrollIntoView({ block: 'start', behavior: 'instant' });
  };
  const submit = (e) => {
    e.preventDefault();
    const found = validateStep(step, data);
    setErrors(found);
    if (!Object.keys(found).length) go(step + 1);
    else
      requestAnimationFrame(() =>
        document
          .querySelector('.field-error')
          ?.closest('label')
          ?.querySelector('input,select,textarea')
          ?.focus(),
      );
  };
  const vehicle = vehicleOptions.includes(data.vehicle)
    ? vehicleOptions
    : [data.vehicle, ...vehicleOptions];
  return (
    <>
      <PageIntro eyebrow="PERSONALIZED TRAVEL" title="Plan Your Trip">
        Build a tailored enquiry in a few steps. This demo keeps your entries in
        this page only and never sends them.
      </PageIntro>
      <section className="section container planner-layout">
        <aside className="step-list" aria-label="Trip planning progress">
          {steps.map((name, i) => (
            <button
              key={name}
              type="button"
              disabled={i + 1 > step}
              onClick={() => go(i + 1)}
              aria-current={step === i + 1 ? 'step' : undefined}
              className={step === i + 1 ? 'active' : ''}
            >
              <span>{i + 1 < step ? <Check size={16} /> : '0' + (i + 1)}</span>
              {name}
            </button>
          ))}
        </aside>
        <div className="planner-panel" id="planner-form">
          <div className="eyebrow">
            <span />
            STEP 0{step} OF 05
          </div>
          <h2>{steps[step - 1]}</h2>
          {step < 5 ? (
            <form onSubmit={submit} noValidate>
              <div className="form-grid">
                {step === 1 && (
                  <>
                    {field('start', 'Starting location', {
                      placeholder: 'City or town',
                    })}
                    {field('destination', 'Destination', {
                      placeholder: 'Choose or enter a destination',
                      list: 'destinations',
                    })}
                    <datalist id="destinations">
                      {destinations.map((v) => (
                        <option key={v} value={v} />
                      ))}
                    </datalist>
                    {field('departure', 'Departure date', {
                      type: 'date',
                      min: localDate(),
                    })}
                    {field('returnDate', 'Return date (optional)', {
                      type: 'date',
                      min: data.departure || localDate(),
                    })}
                    {field('type', 'Trip type', { options: tripTypes })}
                  </>
                )}
                {step === 2 && (
                  <>
                    {field('adults', 'Adults', {
                      type: 'number',
                      min: 1,
                      max: 100,
                    })}
                    {field('children', 'Children', {
                      type: 'number',
                      min: 0,
                      max: 100,
                    })}
                    <div className="passenger-total">
                      Total passengers{' '}
                      <strong>
                        {(Number(data.adults) || 0) +
                          (Number(data.children) || 0)}
                      </strong>
                    </div>
                  </>
                )}
                {step === 3 && (
                  <>
                    {field('vehicle', 'Vehicle preference', {
                      options: vehicle,
                    })}
                    {field('accommodation', 'Accommodation preference', {
                      options: [
                        'No preference',
                        'Hotel',
                        'Homestay',
                        'Houseboat',
                        'Other',
                      ],
                    })}
                    {field('budget', 'Budget range (optional)', {
                      placeholder: 'Your preferred range',
                    })}
                    {field('requirements', 'Customized requirements', {
                      multiline: true,
                      rows: 3,
                    })}
                  </>
                )}
                {step === 4 && (
                  <>
                    <p className="form-notice">
                      Use fictional contact details for this demonstration.
                    </p>
                    {field('name', 'Name', {
                      placeholder: 'Sample traveller',
                      autoComplete: 'off',
                    })}
                    {field('phone', 'Phone', {
                      type: 'tel',
                      placeholder: 'Demo phone number',
                      autoComplete: 'off',
                    })}
                    {field('email', 'Email', {
                      type: 'email',
                      placeholder: 'traveller@example.com',
                      autoComplete: 'off',
                    })}
                    {field('notes', 'Additional notes (optional)', {
                      multiline: true,
                      rows: 3,
                    })}
                  </>
                )}
              </div>
              <div className="form-actions">
                {step > 1 && (
                  <button
                    type="button"
                    className="button button-secondary"
                    onClick={() => go(step - 1)}
                  >
                    <ArrowLeft size={16} /> Back
                  </button>
                )}
                <button className="button button-dark" type="submit">
                  Continue <ArrowRight size={16} />
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="review-list">
                {[
                  [
                    'Travel details',
                    data.start +
                      ' → ' +
                      data.destination +
                      ' · ' +
                      data.departure +
                      (data.returnDate ? ' to ' + data.returnDate : '') +
                      ' · ' +
                      data.type,
                  ],
                  [
                    'Travellers',
                    data.adults + ' adults, ' + data.children + ' children',
                  ],
                  [
                    'Preferences',
                    data.vehicle +
                      ' · ' +
                      data.accommodation +
                      ' · ' +
                      (data.budget || 'No budget specified') +
                      ' · ' +
                      (data.requirements || 'No requirements'),
                  ],
                  [
                    'Contact details',
                    data.name +
                      ' · ' +
                      data.phone +
                      ' · ' +
                      data.email +
                      ' · ' +
                      (data.notes || 'No notes'),
                  ],
                ].map(([title, text], i) => (
                  <div key={title}>
                    <div>
                      <strong>{title}</strong>
                      <p>{text}</p>
                    </div>
                    <button
                      onClick={() => go(i + 1)}
                      aria-label={'Edit ' + title}
                    >
                      <Pencil size={16} /> Edit
                    </button>
                  </div>
                ))}
              </div>
              <h3>Enquiry message</h3>
              <CopyMessage message={enquiryMessage(data)} />
              <p className="muted-note">
                A future WhatsApp integration could open a prefilled message
                after explicit consent. This demo does not send messages.
              </p>
              <Link className="text-link" to="/">
                Return home <ArrowRight size={16} />
              </Link>
            </>
          )}
        </div>
      </section>
    </>
  );
}
