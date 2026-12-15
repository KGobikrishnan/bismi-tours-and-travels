import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Plus, Pencil, Trash2 } from 'lucide-react';
import { packages } from '../data/packages';
import { vehicles } from '../data/vehicles';
import { gallery } from '../data/gallery';
import { business } from '../config/business';
import { PageIntro } from '../components/Shared';

const key = 'bismi-concept-admin-v1';
function initial() {
  return {
    packages: packages.map(({ slug, title, category }) => ({
      slug,
      title,
      category,
    })),
    vehicles: vehicles.map(({ slug, title, seating }) => ({
      slug,
      title,
      seating,
    })),
    gallery: gallery.map(({ title, category }) => ({
      title,
      category,
      visible: true,
    })),
    enquiries: [
      { title: 'Sample traveller A', category: 'Munnar', status: 'New' },
      { title: 'Sample traveller B', category: 'Alleppey', status: 'Reviewed' },
    ],
    content: {
      title: 'Every Journey Deserves to Be Extraordinary.',
      tagline: business.tagline,
    },
    settings: { title: business.name, location: business.location },
  };
}
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return saved || initial();
  } catch {
    return initial();
  }
}
export default function Admin() {
  const [data, setData] = useState(load);
  const [tab, setTab] = useState('Overview');
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState({});
  const [filter, setFilter] = useState('All');
  const save = (next) => {
    setData(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* Memory remains usable. */
    }
  };
  const section = tab.toLowerCase();
  const list = Array.isArray(data[section]) ? data[section] : [];
  const startEdit = (index) => {
    setEditing(index);
    setDraft(
      index === -1 ? { title: '', category: 'Customized' } : { ...list[index] },
    );
  };
  const commit = (e) => {
    e.preventDefault();
    const next = [...list];
    if (editing === -1) next.push({ ...draft, slug: 'demo-' + Date.now() });
    else next[editing] = draft;
    save({ ...data, [section]: next });
    setEditing(null);
  };
  const changeTab = (t) => {
    setTab(t);
    setEditing(null);
    setFilter('All');
  };
  return (
    <>
      <PageIntro
        eyebrow="INTERNAL CONCEPT"
        title="Interactive Admin Preview — Demo Data Only"
      >
        Changes stay in this browser’s preview storage. This is not a secure
        administration system.
      </PageIntro>
      <section className="section container">
        <div className="filter-row">
          {[
            'Overview',
            'Packages',
            'Vehicles',
            'Enquiries',
            'Gallery',
            'Content',
            'Settings',
          ].map((t) => (
            <button
              key={t}
              className={'filter-chip ' + (tab === t ? 'selected' : '')}
              onClick={() => changeTab(t)}
            >
              {t}
            </button>
          ))}
        </div>
        {tab === 'Overview' && (
          <div className="reasons-grid">
            {['packages', 'vehicles', 'enquiries'].map((s) => (
              <div className="reason" key={s}>
                <h3>{data[s].length}</h3>
                <p>Sample {s}</p>
              </div>
            ))}
          </div>
        )}
        {['Content', 'Settings'].includes(tab) && (
          <div className="planner-panel">
            <h2>{tab} preview</h2>
            <div className="form-grid">
              {Object.entries(data[section]).map(([k, v]) => (
                <label key={k} className="form-field">
                  <span>{k}</span>
                  <input
                    value={v}
                    onChange={(e) =>
                      save({
                        ...data,
                        [section]: { ...data[section], [k]: e.target.value },
                      })
                    }
                  />
                </label>
              ))}
            </div>
            <h3>Preview</h3>
            <p>{Object.values(data[section]).join(' · ')}</p>
          </div>
        )}
        {list.length > 0 || tab === 'Packages' ? (
          <div className="planner-panel">
            <h2>{tab}</h2>
            {tab === 'Packages' && (
              <button
                className="button button-dark"
                onClick={() => startEdit(-1)}
              >
                <Plus size={16} /> Add sample package
              </button>
            )}
            {tab === 'Enquiries' && (
              <label className="form-field">
                <span>Filter status</span>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  {['All', 'New', 'Reviewed', 'Closed'].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
            )}
            {editing !== null && (
              <form onSubmit={commit} className="form-grid">
                {Object.entries(draft)
                  .filter(([k, v]) => k !== 'slug' && typeof v === 'string')
                  .map(([k, v]) => (
                    <label key={k} className="form-field">
                      <span>{k}</span>
                      <input
                        required
                        value={v}
                        onChange={(e) =>
                          setDraft({ ...draft, [k]: e.target.value })
                        }
                      />
                    </label>
                  ))}
                <button className="button button-dark">Save sample</button>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => setEditing(null)}
                >
                  Cancel
                </button>
              </form>
            )}
            {list.map((item, i) =>
              tab === 'Enquiries' &&
              filter !== 'All' &&
              item.status !== filter ? null : (
                <div className="review-list" key={item.slug || i}>
                  <div>
                    <div>
                      <strong>{item.title}</strong>
                      <p>
                        {item.category || item.seating} {item.status || ''}
                      </p>
                    </div>
                    {tab === 'Enquiries' ? (
                      <select
                        aria-label="Sample enquiry status"
                        value={item.status}
                        onChange={(e) => {
                          const next = [...list];
                          next[i] = { ...item, status: e.target.value };
                          save({ ...data, [section]: next });
                        }}
                      >
                        {['New', 'Reviewed', 'Closed'].map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    ) : tab === 'Gallery' ? (
                      <label>
                        <input
                          type="checkbox"
                          checked={item.visible}
                          onChange={(e) => {
                            const next = [...list];
                            next[i] = { ...item, visible: e.target.checked };
                            save({ ...data, [section]: next });
                          }}
                        />{' '}
                        Visible
                      </label>
                    ) : (
                      <button onClick={() => startEdit(i)}>
                        <Pencil size={15} /> Edit
                      </button>
                    )}
                    {tab === 'Packages' && (
                      <button
                        aria-label={'Delete ' + item.title}
                        onClick={() =>
                          save({
                            ...data,
                            packages: list.filter((_, n) => n !== i),
                          })
                        }
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                </div>
              ),
            )}
          </div>
        ) : null}
        <div className="form-actions">
          <button
            className="button button-secondary"
            onClick={() => {
              save(initial());
              setEditing(null);
              setTab('Overview');
            }}
          >
            Reset demo data
          </button>
          <Link to="/" className="button button-dark">
            <ArrowLeft size={16} /> Website
          </Link>
        </div>
      </section>
    </>
  );
}
