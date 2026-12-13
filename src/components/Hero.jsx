import { useEffect, useState } from 'react'
import { FiGithub, FiInstagram, FiMail, FiDownload, FiArrowRight, FiMapPin } from 'react-icons/fi'
import { profile, stats } from '../data'

function Typed({ words }) {
  const [i, setI] = useState(0)
  const [txt, setTxt] = useState('')
  const [del, setDel] = useState(false)

  useEffect(() => {
    const full = words[i]
    let delay = del ? 35 : 75
    if (!del && txt === full) delay = 1600
    if (del && txt === '') delay = 300
    const t = setTimeout(() => {
      if (!del && txt === full) return setDel(true)
      if (del && txt === '') {
        setDel(false)
        return setI((i + 1) % words.length)
      }
      setTxt(full.slice(0, txt.length + (del ? -1 : 1)))
    }, delay)
    return () => clearTimeout(t)
  }, [txt, del, i, words])

  return (
    <span className="typed">
      {txt}
      <span className="caret" aria-hidden="true" />
    </span>
  )
}

export default function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <section id="top" className="hero">
      <div className="glow glow-a" aria-hidden="true" />
      <div className="glow glow-b" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="hello reveal"><span className="dot" /> HELLO, I&apos;M</p>
          <h1 className="reveal" style={{ '--d': '80ms' }}>{profile.name}</h1>
          <h2 className="reveal" style={{ '--d': '160ms' }}>
            {profile.headline} <span className="sep">/</span> <Typed words={profile.roles} />
          </h2>
          <p className="lead reveal" style={{ '--d': '240ms' }}>{profile.intro}</p>

          <div className="actions reveal" style={{ '--d': '320ms' }}>
            <a className="btn primary" href="#projects">View My Projects <FiArrowRight /></a>
            {profile.cv ? (
              <a className="btn ghost" href={profile.cv} download><FiDownload /> Download CV</a>
            ) : (
              <a className="btn ghost" href="#contact">Get In Touch</a>
            )}
          </div>

          <div className="hero-meta reveal" style={{ '--d': '400ms' }}>
            <div className="socials">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
              <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><FiInstagram /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><FiMail /></a>
            </div>
            <span className="loc"><FiMapPin /> {profile.location}</span>
          </div>

          <div className="stats reveal" style={{ '--d': '480ms' }}>
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <strong className="grad">{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual reveal" style={{ '--d': '200ms' }}>
          <div className="arch">
            <span className="chip chip-1">Django</span>
            <span className="chip chip-2">JavaScript</span>
            <span className="chip chip-3">Python</span>
            <span className="orbit orbit-1" aria-hidden="true" />
            <span className="orbit orbit-2" aria-hidden="true" />
            <span className="orb" aria-hidden="true" />
            <div className="ring">
              <div className="photo">
                {photoFailed ? (
                  <span className="initials">{profile.initials}</span>
                ) : (
                  <img src="/profile.jpg" alt={`Portrait of ${profile.name}`} onError={() => setPhotoFailed(true)} />
                )}
              </div>
            </div>
            <div className="arch-caption">
              <span>BSc Information Technology</span>
              <strong className="grad">UNDERGRADUATE</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
