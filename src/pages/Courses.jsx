import { PageHero, Section } from '../components/Section'
import { categories } from '../data'
import { PlayCircle } from 'lucide-react'

export default function Courses() {
  return (
    <>
      <PageHero eyebrow="Accredited Academy Catalog" title="Pre-recorded Courses" text="Explore professional courses and learn at your own pace." />
      <Section title="Specialized disciplines" text="Choose an industry track.">
        <div className="grid-5">
          {categories.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card cat">
              <div className="icon-box dark"><Icon size={22} /></div>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section tint>
        <div className="card empty">
          <div className="icon-box big"><PlayCircle size={40} /></div>
          <span className="eyebrow">Catalog update in progress</span>
          <h3>Courses are coming soon</h3>
          <p>Mentors are preparing accredited pre-recorded courses for every discipline. Check back soon.</p>
        </div>
      </Section>
    </>
  )
}
