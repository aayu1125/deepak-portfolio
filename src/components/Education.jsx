import SectionHead from './SectionHead'
import { education } from '../data'

export default function Education() {
  return (
    <section id="education" className="section alt">
      <div className="container">
        <SectionHead label="EDUCATION" title="My academic" accent="journey." />
        <div className="timeline">
          {education.map((e, i) => (
            <div key={e.title} className="t-item reveal" style={{ '--d': `${i * 90}ms` }}>
              <div className="t-date">{e.period}</div>
              <span className={`t-dot ${e.current ? 'current' : ''}`} aria-hidden="true" />
              <article className="card t-card">
                <div className="t-top">
                  <span className="num">0{i + 1}</span>
                  <span className="pill">{e.detail}</span>
                </div>
                <h3>{e.title}</h3>
                <p className="company">{e.city ? `${e.place} · ${e.city}` : e.place}</p>
                <p>{e.text}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
