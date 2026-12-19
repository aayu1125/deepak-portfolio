import { FiGithub, FiExternalLink, FiCheck } from 'react-icons/fi'
import SectionHead from './SectionHead'
import { projects } from '../data'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead
          label="PROJECTS"
          title="Things I've"
          accent="built and shipped."
          sub="A selection of full-stack and front-end projects from coursework, teams and personal practice."
        />
        <div className="grid projects">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className={`card project reveal ${p.featured ? 'featured' : ''}`}
              style={{ '--d': `${(i % 3) * 90}ms`, '--ph': p.hue ?? 200 }}
            >
              <div className="project-top">
                <span className="num">0{i + 1}</span>
                <span className="pill">{p.type}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              {p.highlights && (
                <ul className="highlights">
                  {p.highlights.map((h) => <li key={h}><FiCheck /> {h}</li>)}
                </ul>
              )}
              <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              <div className="project-foot">
                <span className={`status ${p.status === 'In progress' ? 'wip' : 'done'}`}>{p.status}</span>
                <div className="project-links">
                  {p.repo && <a href={p.repo} target="_blank" rel="noreferrer"><FiGithub /> Code</a>}
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer"><FiExternalLink /> Live</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
