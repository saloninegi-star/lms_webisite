import { PageHero, Section } from '../components/Section'
import { WebinarCard } from '../components/Cards'
import { webinars } from '../data'
import { Award } from 'lucide-react'

export default function Webinars() {
  return (
    <>
      <PageHero eyebrow="Live Learning" title="Live Webinars" text="Explore and join expert-led live learning sessions." />
      <Section>
        <div className="grid-3">{webinars.map((w) => <WebinarCard key={w.title} w={w} />)}</div>
        <div className="note"><Award size={22} /> <div><strong>Accredited Continuing Education</strong><br />Live attendances count towards AIA, PMI-PMP, and OSHA CEU certifications.</div></div>
      </Section>
    </>
  )
}
