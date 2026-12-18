import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
import JobCards from '../components/JobCards';

export const TYPES = ['Full-time', 'Part-time', 'Internship', 'Contract', 'Remote'];
const CATEGORIES = ['Frontend Developer', 'Backend Developer', 'MERN Stack Developer', 'React Developer', 'Data Analyst', 'UI/UX Designer'];

export default function Home() {
  const [q, setQ] = useState('');
  const [jobs, setJobs] = useState(null);
  const [error, setError] = useState('');
  const slider = useRef(null);
  const nav = useNavigate();
  useEffect(() => {
    api('/jobs').then(d => setJobs(d.jobs.slice(0, 6))).catch(e => setError(e.message));
  }, []);
  const search = text => nav('/browse' + (text.trim() ? '?' + new URLSearchParams({ q: text.trim() }) : ''));
  const slide = dir => slider.current.scrollBy({ left: dir * 260, behavior: 'smooth' });
  return (<div className="home">
    <section className="intro">
      <span className="pill">🏢 No.1 Job Hunt Website</span>
      <h1>Search Apply &<br />Get Your <em>Dream Job</em></h1>
      <p>Start your hunt for the best, life-changing career opportunities from here in your selected areas conveniently and get hired quickly.</p>
      <form className="search" onSubmit={e => { e.preventDefault(); search(q); }}>
        <input placeholder="Find Your Dream Job" value={q} onChange={e => setQ(e.target.value)} />
        <button aria-label="Search">🔍</button>
      </form>
    </section>
    <section className="categories">
      <h2>Categories</h2>
      <p>Explore our extensive job market.</p>
      <div className="carousel">
        <button className="arrow" aria-label="Previous" onClick={() => slide(-1)}>←</button>
        <div className="track" ref={slider}>
          {CATEGORIES.map(c => <button key={c} className="chip" onClick={() => search(c)}>{c}</button>)}
        </div>
        <button className="arrow" aria-label="Next" onClick={() => slide(1)}>→</button>
      </div>
    </section>
    <section>
      <h2 className="latest"><em>Latest & Top</em> Job Openings</h2>
      {error ? <p className="error">{error}</p>
        : jobs === null ? <p className="muted">Loading...</p>
        : jobs.length ? <JobCards jobs={jobs} /> : <p className="muted">No jobs posted yet.</p>}
      {jobs?.length > 0 && <p className="more"><Link to="/browse" className="btn">View all jobs</Link></p>}
    </section>
  </div>);
}
