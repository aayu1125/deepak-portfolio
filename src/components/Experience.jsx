import { FiBriefcase, FiCheckCircle } from 'react-icons/fi'
import SectionHead from './SectionHead'
import { experience } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="section alt">
      <div className="container">
        <SectionHead label="EXPERIENCE" title="Hands-on work in a" accent="professional team." />
        <div className="narrow">
          {experience.map((e) => (
            <article key={e.role} className="card exp reveal">
              <div className="exp-head">
                <span className="icon-box"><FiBriefcase /></span>
                <div>
                  <h3>{e.role}</h3>
                  <p className="company">{e.company} · {e.place}</p>
                </div>
                <div className="exp-side">
                  <span className="pill">{e.type}</span>
                  <span className="period">{e.period}</span>
                </div>
              </div>
              <ul className="check-list">
                {e.points.map((p) => <li key={p}><FiCheckCircle /> {p}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
