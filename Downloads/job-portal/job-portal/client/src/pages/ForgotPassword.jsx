import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
export default function ForgotPassword() {
  const [f, setF] = useState({ email: '', otp: '', password: '' });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const nav = useNavigate();
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setError('');
    try {
      if (!sent) { await api('/auth/forgot-password', 'POST', { email: f.email }); setSent(true); }
      else { await api('/auth/reset-password', 'POST', f); alert('Password changed. Please log in.'); nav('/login'); }
    } catch (err) { setError(err.message); }
  };
  return (
    <form className="form narrow" onSubmit={submit}>
      <h2>{sent ? 'Set a new password' : 'Forgot password?'}</h2>
      {error && <p className="error">{error}</p>}
      {sent && <p className="success">If this email is registered, an OTP has been sent.</p>}
      <label>Email<input required type="email" value={f.email} onChange={set('email')} disabled={sent} /></label>
      {sent && <>
        <label>OTP<input required inputMode="numeric" maxLength={6} value={f.otp} onChange={set('otp')} /></label>
        <label>New password<input required type="password" minLength={6} value={f.password} onChange={set('password')} /></label>
      </>}
      <button>{sent ? 'Change password' : 'Send OTP'}</button>
    </form>
  );
}
