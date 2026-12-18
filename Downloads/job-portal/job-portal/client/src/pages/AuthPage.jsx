import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
export default function AuthPage({ register, onDone }) {
  const [f, setF] = useState({ name: '', email: '', password: '', role: 'seeker' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const verify = () => nav('/verify-email?' + new URLSearchParams({ email: f.email.trim() }));
  const submit = async e => {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      const data = await api(register ? '/auth/register' : '/auth/login', 'POST', f);
      register ? verify() : onDone(data);
    } catch (err) {
      if (err.code === 'NOT_VERIFIED') return verify();
      setError(err.message);
      setBusy(false);
    }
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
      <button disabled={busy}>{busy ? 'Please wait...' : register ? 'Sign up' : 'Login'}</button>
      {!register && <Link to="/forgot-password">Forgot password?</Link>}
    </form>
  );
}
