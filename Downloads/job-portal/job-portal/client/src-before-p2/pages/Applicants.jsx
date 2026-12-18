import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api';
export default function Applicants() {
  const { id } = useParams();
  const [list, setList] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api(`/applications/job/${id}`).then(setList).catch(e => setError(e.message)); }, [id]);
  const change = async (appId, status) => {
    try {
      await api(`/applications/${appId}`, 'PATCH', { status });
      setList(l => l.map(a => a._id === appId ? { ...a, status } : a));
    } catch (e) { setError(e.message); }
  };
  if (!list) return <p>{error || 'Loading...'}</p>;
  return (<>
    <h2>Applicants</h2>
    {error && <p className="error">{error}</p>}
    {!list.length && <p className="muted">No applications yet.</p>}
    {list.map(a => (<div key={a._id} className="row">
      <div><b>{a.applicant?.name}</b><div className="muted">{a.applicant?.email}</div>
        <a href={a.resumeUrl} target="_blank" rel="noreferrer">View resume</a>
        {a.coverLetter && <p className="pre">{a.coverLetter}</p>}</div>
      <select value={a.status} onChange={e => change(a._id, e.target.value)}>
        {['Applied', 'Shortlisted', 'Rejected', 'Hired'].map(s => <option key={s}>{s}</option>)}
      </select>
    </div>))}
  </>);
}
