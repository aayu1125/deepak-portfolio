import { useEffect, useState } from 'react'
import { FiAward, FiZoomIn, FiX, FiExternalLink } from 'react-icons/fi'
import SectionHead from './SectionHead'
import { certificates, awards } from '../data'

export default function Certificates() {
  const [open, setOpen] = useState(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <section id="certificates" className="section">
      <div className="container">
        <SectionHead
          label="CERTIFICATES"
          title="Training and"
          accent="achievements."
          sub="Completed courses and awards that reflect steady learning and consistent effort."
        />

        <div className="grid cert-grid">
          {certificates.map((c, i) => (
            <article key={c.title} className="card cert-card reveal" style={{ '--d': `${i * 100}ms` }}>
              <button className="cert-img" onClick={() => setOpen(c)} aria-label={`View certificate: ${c.title}`}>
                <img src={c.image} alt={c.alt} loading="lazy" />
                <span className="zoom"><FiZoomIn /> View</span>
              </button>
              <div className="cert-body">
                <span className="pill">{c.meta}</span>
                <h3>{c.title}</h3>
                <p className="company">{c.issuer}</p>
                <p>{c.detail}</p>
                {c.verify && (
                  <a className="verify" href={c.verify} target="_blank" rel="noreferrer">
                    <FiExternalLink /> Verify certificate
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="grid awards">
          {awards.map((a, i) => (
            <article key={a.title} className="card award reveal" style={{ '--d': `${i * 100}ms` }}>
              <span className="icon-box"><FiAward /></span>
              <div>
                <h3>{a.title}</h3>
                <p>{a.meta}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
          <button className="lightbox-close" aria-label="Close" onClick={() => setOpen(null)}><FiX /></button>
          <img src={open.image} alt={open.alt} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  )
}
