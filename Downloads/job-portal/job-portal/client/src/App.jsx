import { useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { api } from './api';
import Home from './pages/Home';
import Browse from './pages/Browse';
import Jobs from './pages/Jobs';
import AuthPage from './pages/AuthPage';
import VerifyEmail from './pages/VerifyEmail';
import ForgotPassword from './pages/ForgotPassword';
import JobDetails from './pages/JobDetails';
import MyApplications from './pages/MyApplications';
import Dashboard from './pages/Dashboard';
import JobForm from './pages/JobForm';
import Applicants from './pages/Applicants';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!localStorage.getItem('token'));
  const [offline, setOffline] = useState(false);
  const nav = useNavigate();
  useEffect(() => {
    if (!localStorage.getItem('token')) return;
    api('/auth/me').then(setUser).catch(e => e.status === 401 ? localStorage.removeItem('token') : setOffline(true)).finally(() => setLoading(false));
  }, []);
  const login = ({ token, user }) => { localStorage.setItem('token', token); setUser(user); nav('/'); };
  const logout = () => { localStorage.removeItem('token'); setUser(null); nav('/'); };
  const only = (role, el) => user?.role === role ? el : <Navigate to={user ? '/' : '/login'} replace />;
  const guest = el => user ? <Navigate to="/" replace /> : el;
  if (loading) return <p className="container">Loading...</p>;
  if (offline) return (
    <div className="container">
      <p className="error">Server se connect nahi ho pa raha. Check karo ki backend chal raha hai.</p>
      <button onClick={() => window.location.reload()}>Try again</button>
    </div>
  );
  return (<>
    <nav>
      <Link to="/" className="logo">Job <span>Portal</span></Link>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/browse">Browse</Link>
        <Link to="/jobs">Jobs</Link>
        {user?.role === 'seeker' && <Link to="/applications">My Applications</Link>}
        {user?.role === 'recruiter' && <Link to="/dashboard">Dashboard</Link>}
        {user ? <><span>{user.name}</span><button onClick={logout}>Logout</button></>
              : <><Link to="/login" className="btn outline">Login</Link><Link to="/register" className="btn red">Register</Link></>}
      </div>
    </nav>
    <main className="container">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/login" element={guest(<AuthPage key="login" onDone={login} />)} />
        <Route path="/register" element={guest(<AuthPage key="register" register onDone={login} />)} />
        <Route path="/verify-email" element={guest(<VerifyEmail onDone={login} />)} />
        <Route path="/forgot-password" element={guest(<ForgotPassword />)} />
        <Route path="/jobs/:id" element={<JobDetails user={user} />} />
        <Route path="/applications" element={only('seeker', <MyApplications />)} />
        <Route path="/dashboard" element={only('recruiter', <Dashboard />)} />
        <Route path="/dashboard/new" element={only('recruiter', <JobForm />)} />
        <Route path="/dashboard/edit/:id" element={only('recruiter', <JobForm />)} />
        <Route path="/dashboard/applicants/:id" element={only('recruiter', <Applicants />)} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  </>);
}
