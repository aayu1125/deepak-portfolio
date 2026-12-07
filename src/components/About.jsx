import SectionHead from './SectionHead'
import { about } from '../data'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead label="ABOUT ME" title="Building useful web products," accent="end to end." />
        <div className="about-grid">
          <div className="about-text reveal">
            {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="trait-list">
            {about.traits.map((t, i) => (
              <div key={t.title} className="trait card reveal" style={{ '--d': `${i * 100}ms` }}>
                <span className="num">0{i + 1}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
