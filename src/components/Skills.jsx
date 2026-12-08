import { FiLayers, FiServer, FiCode, FiDatabase, FiPenTool, FiEdit3 } from 'react-icons/fi'
import SectionHead from './SectionHead'
import { skills } from '../data'

const icons = { front: FiLayers, back: FiServer, code: FiCode, db: FiDatabase, design: FiPenTool, seo: FiEdit3 }

export default function Skills() {
  return (
    <section id="skills" className="section alt">
      <div className="container">
        <SectionHead
          label="MY SKILLS"
          title="Technologies I use to"
          accent="build real projects."
          sub="A balanced toolkit across front end, back end and content, built through coursework, a Django course and personal projects."
        />
        <div className="grid three">
          {skills.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <article key={s.title} className="card skill reveal" style={{ '--d': `${(i % 3) * 90}ms` }}>
                <span className="icon-box"><Icon /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul className="tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
