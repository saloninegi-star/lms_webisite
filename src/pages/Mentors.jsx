import { PageHero, Section } from '../components/Section'
import { mentorPerks } from '../data'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'

export default function Mentors() {
  return (
    <>
      <PageHero eyebrow="Mentor Mode" title="Become a Mentor" text="Share your field-tested expertise, mentor the next generation of engineers, and manage high-impact learning services on Construction Wizards." />
      <Section>
        <div className="grid-3">
          {mentorPerks.map((p) => (
            <div key={p.title} className="card feature">
              <div className="icon-box dark"><Check size={24} /></div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
        <div className="center"><Link to="/" className="btn btn-primary">Back to Home</Link></div>
      </Section>
    </>
  )
}
