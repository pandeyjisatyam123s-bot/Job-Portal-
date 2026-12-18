import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api';
export default function JobDetails({ user }) {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [f, setF] = useState({ resumeUrl: '', coverLetter: '' });
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  useEffect(() => { api(`/jobs/${id}`).then(setJob).catch(e => setError(e.message)); }, [id]);
  const submit = async e => {
    e.preventDefault(); setError('');
    try { await api(`/applications/${id}`, 'POST', f); setDone(true); }
    catch (err) { setError(err.message); }
  };
  if (!job) return <p>{error || 'Loading...'}</p>;
  return (<div className="details">
    <span className="badge">{job.type}</span>
    <h1>{job.title}</h1>
    <p>{job.company} · {job.location}{job.salary && ` · ${job.salary}`}</p>
    <h3>Description</h3><p className="pre">{job.description}</p>
    {job.status === 'closed' ? <p className="muted">This job is closed.</p>
    : !user ? <p><Link to="/login">Log in</Link> as a job seeker to apply.</p>
    : user.role !== 'seeker' ? null
    : done ? <p className="success">Application submitted!</p>
    : <form className="form" onSubmit={submit}>
        <h3>Apply for this job</h3>
        {error && <p className="error">{error}</p>}
        <label>Resume link (Google Drive, Dropbox etc.)
          <input required type="url" placeholder="https://" value={f.resumeUrl} onChange={e => setF({ ...f, resumeUrl: e.target.value })} /></label>
        <label>Cover letter (optional)
          <textarea rows="5" maxLength="5000" value={f.coverLetter} onChange={e => setF({ ...f, coverLetter: e.target.value })} /></label>
        <button>Submit application</button>
      </form>}
  </div>);
}
