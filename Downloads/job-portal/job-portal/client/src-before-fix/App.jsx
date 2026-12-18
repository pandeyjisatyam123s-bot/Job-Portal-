import { useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { api } from './api';
import Home from './pages/Home';
import Browse from './pages/Browse';
import Jobs from './pages/Jobs';
import AuthPage from './pages/AuthPage';
import JobDetails from './pages/JobDetails';
import MyApplications from './pages/MyApplications';
import Dashboard from './pages/Dashboard';
import JobForm from './pages/JobForm';
import Applicants from './pages/Applicants';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!localStorage.getItem('token'));
  const nav = useNavigate();
  useEffect(() => {
    if (!localStorage.getItem('token')) return;
    api('/auth/me').then(setUser).catch(() => localStorage.removeItem('token')).finally(() => setLoading(false));
  }, []);
  const login = ({ token, user }) => { localStorage.setItem('token', token); setUser(user); nav('/'); };
  const logout = () => { localStorage.removeItem('token'); setUser(null); nav('/'); };
  const only = (role, el) => user?.role === role ? el : <Navigate to="/login" replace />;
  if (loading) return <p className="container">Loading...</p>;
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
        <Route path="/login" element={<AuthPage key="login" onDone={login} />} />
        <Route path="/register" element={<AuthPage key="register" register onDone={login} />} />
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
