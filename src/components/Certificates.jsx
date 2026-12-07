import { FiAward, FiShield } from 'react-icons/fi'
import SectionHead from './SectionHead'
import { certificates } from '../data'

export default function Certificates() {
  return (
    <section id="certificates" className="section">
      <div className="container">
        <SectionHead
          label="RECOGNITION"
          title="Certificates &"
          accent="achievements."
          sub="Training and awards that reflect consistent effort and discipline."
        />
        <div className="grid three">
          {certificates.map((c, i) => (
            <article key={c.title} className="card cert reveal" style={{ '--d': `${i * 90}ms` }}>
              <span className="icon-box big">{c.icon === 'cert' ? <FiShield /> : <FiAward />}</span>
              <span className="pill">{c.badge}</span>
              <h3>{c.title}</h3>
              <p>{c.meta}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
