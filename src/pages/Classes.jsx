import { PageHero, Section } from '../components/Section'
import { ClassCard } from '../components/Cards'
import { classes } from '../data'

export default function Classes() {
  return (
    <>
      <PageHero eyebrow="In-Person Training" title="Physical Classes" text="Learn through practical, instructor-led classroom sessions and jobsite workshops." />
      <Section>
        <div className="grid-3">{classes.map((c) => <ClassCard key={c.title} c={c} />)}</div>
        <div className="note brown">
          <div>
            <strong>Need Training at Your Project Site?</strong><br />
            Can't find a session in your region? Construction Wizards delivers mobile field labs and on-premise crew certifications.
          </div>
        </div>
      </Section>
    </>
  )
}
