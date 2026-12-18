import { Link } from 'react-router-dom';
export default function JobCards({ jobs }) {
  return (
    <div className="grid">{jobs.map(j => (
      <Link key={j._id} to={`/jobs/${j._id}`} className="card">
        <span className="badge">{j.type}</span>
        <h3>{j.title}</h3><p>{j.company}</p>
        <p className="muted">{j.location}{j.salary && ` · ${j.salary}`}</p>
      </Link>))}</div>
  );
}
