import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Section } from '../components/Section'
import { WebinarCard, ClassCard } from '../components/Cards'
import { categories, formats, highlights, webinars, classes } from '../data'
import logo from '../assets/logo.png'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <span className="chip">ISO 9001:2015 • Accredited Learning</span>
            <h1>Welcome to <span>Construction Wizards</span></h1>
            <p>Your space to learn, create and share construction knowledge. Courses, live webinars and hands-on classes taught by verified industry mentors.</p>
            <div className="hero-actions">
              <Link to="/courses" className="btn btn-primary">Explore Courses <ArrowRight size={18} /></Link>
              <Link to="/mentors" className="btn btn-light">Become a Mentor</Link>
            </div>
            <div className="highlights">
              {highlights.map(({ icon: Icon, title }) => (
                <div key={title}><Icon size={22} /><span>{title}</span></div>
              ))}
            </div>
          </div>
          <div className="hero-logo"><img src={logo} alt="Construction Wizards logo" /></div>
        </div>
      </section>

      <Section eyebrow="Ways to learn" title="Learn the way that suits you" text="Three formats, one accredited platform.">
        <div className="grid-3">
          {formats.map(({ icon: Icon, title, text, to, cta }) => (
            <Link to={to} key={title} className="card feature">
              <div className="icon-box"><Icon size={26} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="link">{cta} <ArrowRight size={16} /></span>
            </Link>
          ))}
        </div>
      </Section>

      <Section tint eyebrow="Categories" title="Industry tracks" text="Courses are categorized for accredited discoverability across Construction Wizards registries.">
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

      <Section eyebrow="Live Webinars" title="Upcoming sessions" text="Explore and join expert-led live learning sessions.">
        <div className="grid-3">{webinars.map((w) => <WebinarCard key={w.title} w={w} />)}</div>
        <div className="center"><Link to="/webinars" className="btn btn-outline">All webinars</Link></div>
      </Section>

      <Section tint eyebrow="Physical Classes" title="Hands-on, on-site training" text="Practical, instructor-led classroom sessions and jobsite workshops.">
        <div className="grid-3">{classes.map((c) => <ClassCard key={c.title} c={c} />)}</div>
        <div className="center"><Link to="/classes" className="btn btn-outline">All classes</Link></div>
      </Section>

      <section className="cta">
        <div className="container">
          <h2>Share your field-tested expertise</h2>
          <p>Mentor the next generation of engineers and manage high-impact learning services.</p>
          <Link to="/mentors" className="btn btn-gold">Explore Mentor Mode <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  )
}
