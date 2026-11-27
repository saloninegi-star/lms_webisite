export function Section({ eyebrow, title, text, children, tint }) {
  return (
    <section className={`section ${tint ? 'tint' : ''}`}>
      <div className="container">
        {(eyebrow || title) && (
          <div className="section-head">
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h2>{title}</h2>
            {text && <p>{text}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}

export function PageHero({ eyebrow, title, text }) {
  return (
    <div className="page-hero">
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </div>
  )
}
