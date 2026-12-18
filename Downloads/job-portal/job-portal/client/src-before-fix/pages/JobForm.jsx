import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';
import { TYPES } from './Home';
export default function JobForm() {
  const { id } = useParams();
  const nav = useNavigate();
  const [f, setF] = useState({ title: '', company: '', location: '', type: 'Full-time', salary: '', description: '' });
  const [error, setError] = useState('');
  useEffect(() => { if (id) api(`/jobs/${id}`).then(setF).catch(e => setError(e.message)); }, [id]);
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setError('');
    try { await api(id ? `/jobs/${id}` : '/jobs', id ? 'PUT' : 'POST', f); nav('/dashboard'); }
    catch (err) { setError(err.message); }
  };
  return (
    <form className="form" onSubmit={submit}>
      <h2>{id ? 'Edit job' : 'Post a job'}</h2>
      {error && <p className="error">{error}</p>}
      <label>Title<input required value={f.title} onChange={set('title')} /></label>
      <label>Company<input required value={f.company} onChange={set('company')} /></label>
      <label>Location<input required value={f.location} onChange={set('location')} /></label>
      <label>Type<select value={f.type} onChange={set('type')}>{TYPES.map(t => <option key={t}>{t}</option>)}</select></label>
      <label>Salary (optional)<input placeholder="e.g. ₹6-10 LPA" value={f.salary || ''} onChange={set('salary')} /></label>
      <label>Description<textarea required rows="8" value={f.description} onChange={set('description')} /></label>
      <button>{id ? 'Save changes' : 'Post job'}</button>
    </form>
  );
}
