import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api';
import JobCards from '../components/JobCards';

export default function Browse() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const page = Math.max(parseInt(params.get('page')) || 1, 1);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let live = true;
    setError('');
    api('/jobs?' + new URLSearchParams({ q, page }))
      .then(d => live && setData(d)).catch(e => live && setError(e.message));
    return () => { live = false; };
  }, [q, page]);
  const go = p => setParams({ ...(q && { q }), page: p });
  return (<>
    <h2>{q ? `Results for "${q}"` : 'Browse all jobs'}</h2>
    {q && <p><button onClick={() => setParams({})}>Clear search</button></p>}
    {error ? <p className="error">{error}</p>
      : !data ? <p className="muted">Loading...</p>
      : data.jobs.length ? <JobCards jobs={data.jobs} /> : <p className="muted">No jobs found.</p>}
    {data?.pages > 1 && <div className="pager">
      <button disabled={page <= 1} onClick={() => go(page - 1)}>Prev</button>
      <span>{page} / {data.pages}</span>
      <button disabled={page >= data.pages} onClick={() => go(page + 1)}>Next</button>
    </div>}
  </>);
}
