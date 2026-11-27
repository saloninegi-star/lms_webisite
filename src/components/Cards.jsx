import { Calendar, Clock, MapPin, Users, BadgeCheck } from 'lucide-react'

export function WebinarCard({ w }) {
  return (
    <article className="card media-card">
      <div className={`media ${w.status}`}>
        <span className={`pill ${w.status === 'live' ? 'pill-live' : 'pill-soft'}`}>{w.badge}</span>
        <span className="pill pill-dark">{w.meta}</span>
        <span className="media-tag">{w.tag}</span>
        <span className="media-mins"><Clock size={14} /> {w.mins}</span>
      </div>
      <div className="card-body">
        <h3>{w.title}</h3>
        <p className="meta"><Calendar size={15} /> {w.when} &nbsp; <Clock size={15} /> {w.time}</p>
        <div className="mentor-box">
          <div className="avatar">{w.mentor[0]}</div>
          <div>
            <strong>{w.mentor}</strong>
            <span>{w.role}</span>
          </div>
          <BadgeCheck size={18} className="verified" />
        </div>
        <button className="btn btn-primary" type="button">{w.cta}</button>
      </div>
    </article>
  )
}

export function ClassCard({ c }) {
  return (
    <article className="card media-card">
      <div className="media class">
        <div className="tag-row">
          {c.tags.map((t) => <span key={t} className="pill pill-brown">{t}</span>)}
        </div>
        <span className="media-seats"><Users size={14} /> {c.note}</span>
        <span className="media-extra">{c.extra}</span>
      </div>
      <div className="card-body">
        <h3>{c.title}</h3>
        <div className="mentor-box column">
          <strong>{c.mentor}</strong>
          <span>{c.role}</span>
          <p className="meta"><MapPin size={15} /> {c.venue}</p>
          <p className="meta"><Calendar size={15} /> {c.when}</p>
        </div>
        <div className="fee-row">
          <div><small>TUITION FEE</small><b>{c.fee}</b> <em>/ seat</em></div>
        </div>
      </div>
    </article>
  )
}
