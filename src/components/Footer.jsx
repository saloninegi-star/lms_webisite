import { Link } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h4>Construction Wizards</h4>
          <p>Your space to learn, create and share construction knowledge.</p>
        </div>
        <div>
          <h5>Learn</h5>
          <Link to="/courses">Pre-recorded Courses</Link>
          <Link to="/webinars">Live Webinars</Link>
          <Link to="/classes">Physical Classes</Link>
        </div>
        <div>
          <h5>Teach</h5>
          <Link to="/mentors">Become a Mentor</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <ShieldCheck size={16} /> Construction Wizards LMS • ISO &amp; CPD Accredited Certifications
      </div>
    </footer>
  )
}
