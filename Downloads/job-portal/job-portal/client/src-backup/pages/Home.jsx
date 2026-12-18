import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
export const TYPES = ['Full-time', 'Part-time', 'Internship', 'Contract', 'Remote'];
export default function Home() {
  const [f, setF] = useState({ q: '', location: '', type: '' });
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ jobs: [], pages: 1 });
  const [error, setError] = useState('');
  useEffect(() => {
    let live = true;
    const t = setTimeout(() => {
      api('/jobs?' + new URLSearchParams({ ...f, page }))
        .then(d => { if (live) { setData(d); setError(''); } })
        .catch(e => live && setError(e.message));
    }, 300);
    return () => { live = false; clearTimeout(t); };
  }, [f, page]);
  const set = k => e => { setF({ ...f, [k]: e.target.value }); setPage(1); };
  return (<>
    <header className="hero">
      <h1>Find your next job</h1>
      <div className="filters">
        <input placeholder="Job title, company, keyword" value={f.q} onChange={set('q')} />
        <input placeholder="Location" value={f.location} onChange={set('location')} />
        <select value={f.type} onChange={set('type')}>
          <option value="">All types</option>{TYPES.map(t => <option key={t}>{t}</option>)}
        </select>
      </div>
    </header>
    {error && <p className="error">{error}</p>}
    {!error && !data.jobs.length && <p className="muted">No jobs found.</p>}
    <div className="grid">{data.jobs.map(j => (
      <Link key={j._id} to={`/jobs/${j._id}`} className="card">
        <span className="badge">{j.type}</span>
        <h3>{j.title}</h3><p>{j.company}</p>
        <p className="muted">{j.location}{j.salary && ` · ${j.salary}`}</p>
      </Link>))}</div>
    {data.pages > 1 && <div className="pager">
      <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button>
      <span>{page} / {data.pages}</span>
      <button disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</button>
    </div>}
  </>);
}
