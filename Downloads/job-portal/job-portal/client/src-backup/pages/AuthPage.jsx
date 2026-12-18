import { useState } from 'react';
import { api } from '../api';
export default function AuthPage({ register, onDone }) {
  const [f, setF] = useState({ name: '', email: '', password: '', role: 'seeker' });
  const [error, setError] = useState('');
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setError('');
    try { onDone(await api(register ? '/auth/register' : '/auth/login', 'POST', f)); }
    catch (err) { setError(err.message); }
  };
  return (
    <form className="form narrow" onSubmit={submit}>
      <h2>{register ? 'Create account' : 'Welcome back'}</h2>
      {error && <p className="error">{error}</p>}
      {register && <label>Name<input required value={f.name} onChange={set('name')} /></label>}
      <label>Email<input required type="email" value={f.email} onChange={set('email')} /></label>
      <label>Password<input required type="password" minLength={6} value={f.password} onChange={set('password')} /></label>
      {register && <label>I am a<select value={f.role} onChange={set('role')}>
        <option value="seeker">Job seeker</option><option value="recruiter">Recruiter</option>
      </select></label>}
      <button>{register ? 'Sign up' : 'Login'}</button>
    </form>
  );
}
