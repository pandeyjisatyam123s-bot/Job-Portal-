import { useEffect, useState } from 'react';
import { api } from '../api';
export default function MyApplications() {
  const [list, setList] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api('/applications/mine').then(setList).catch(e => setError(e.message)); }, []);
  if (!list) return <p>{error || 'Loading...'}</p>;
  return (<>
    <h2>My applications</h2>
    {!list.length && <p className="muted">You haven't applied to any jobs yet.</p>}
    {list.map(a => (<div key={a._id} className="row">
      <div><b>{a.job?.title || 'Job removed'}</b>
        <div className="muted">{a.job?.company} · {new Date(a.createdAt).toLocaleDateString()}</div></div>
      <span className={'badge ' + a.status}>{a.status}</span>
    </div>))}
  </>);
}
