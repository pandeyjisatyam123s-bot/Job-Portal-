import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api';
export default function VerifyEmail({ onDone }) {
  const [params] = useSearchParams();
  const email = params.get('email') || '';
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const run = async fn => {
    setError(''); setInfo('');
    try { await fn(); } catch (e) { setError(e.message); }
  };
  const submit = e => {
    e.preventDefault();
    run(async () => onDone(await api('/auth/verify-email', 'POST', { email, otp })));
  };
  const resend = () => run(async () => setInfo((await api('/auth/resend-otp', 'POST', { email })).message));
  return (
    <form className="form narrow" onSubmit={submit}>
      <h2>Verify your email</h2>
      <p className="muted">Enter the 6-digit OTP sent to {email}</p>
      {error && <p className="error">{error}</p>}
      {info && <p className="success">{info}</p>}
      <label>OTP<input required inputMode="numeric" maxLength={6} value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, ''))} /></label>
      <button>Verify</button>
      <button type="button" onClick={resend}>Resend OTP</button>
    </form>
  );
}
