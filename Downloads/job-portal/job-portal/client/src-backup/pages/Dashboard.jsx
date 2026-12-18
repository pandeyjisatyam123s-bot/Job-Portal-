import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
export default function Dashboard() {
  const [jobs, setJobs] = useState(null);
  const [error, setError] = useState('');
  const load = () => api('/jobs/mine').then(setJobs).catch(e => setError(e.message));
  useEffect(() => { load(); }, []);
  const act = async (fn) => { try { setError(''); await fn(); load(); } catch (e) { setError(e.message); } };
  if (!jobs) return <p>{error || 'Loading...'}</p>;
  return (<>
    <div className="between"><h2>My job posts</h2><Link to="/dashboard/new" className="btn">+ Post a job</Link></div>
    {error && <p className="error">{error}</p>}
    {!jobs.length && <p className="muted">No jobs posted yet.</p>}
    {jobs.map(j => (<div key={j._id} className="row">
      <div><b>{j.title}</b><div className="muted">{j.company} · {j.status}</div></div>
      <div className="actions">
        <Link to={`/dashboard/applicants/${j._id}`}>Applicants</Link>
        <Link to={`/dashboard/edit/${j._id}`}>Edit</Link>
        <button onClick={() => act(() => api(`/jobs/${j._id}`, 'PUT', { status: j.status === 'open' ? 'closed' : 'open' }))}>{j.status === 'open' ? 'Close' : 'Reopen'}</button>
        <button className="danger" onClick={() => confirm('Delete this job and its applications?') && act(() => api(`/jobs/${j._id}`, 'DELETE'))}>Delete</button>
      </div>
    </div>))}
  </>);
}
