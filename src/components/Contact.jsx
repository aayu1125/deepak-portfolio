import { useState } from 'react'
import { FiMail, FiPhone, FiMapPin, FiGithub, FiInstagram, FiSend } from 'react-icons/fi'
import SectionHead from './SectionHead'
import { profile } from '../data'

export default function Contact() {
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name')).trim()
    const from = String(f.get('email')).trim()
    const message = String(f.get('message')).trim()
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from) || message.length < 10) {
      setError('Please enter your name, a valid email and a message of at least 10 characters.')
      return
    }
    setError('')
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\n${name}\n${from}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const items = [
    { icon: <FiMail />, label: 'EMAIL', value: profile.email, href: `mailto:${profile.email}` },
    { icon: <FiPhone />, label: 'PHONE', value: profile.phone, href: `tel:+977${profile.phone}` },
    { icon: <FiGithub />, label: 'GITHUB', value: profile.githubLabel, href: profile.github },
    { icon: <FiInstagram />, label: 'INSTAGRAM', value: profile.instagramLabel, href: profile.instagram },
    { icon: <FiMapPin />, label: 'LOCATION', value: profile.location },
  ]

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHead
          label="GET IN TOUCH"
          title="Let's work"
          accent="together."
          sub="I'm open to internship and junior developer opportunities. Send me a message and I'll reply as soon as I can."
        />
        <div className="contact-grid">
          <div className="contact-info">
            {items.map((it, i) => {
              const inner = (
                <>
                  <span className="icon-box">{it.icon}</span>
                  <span>
                    <small>{it.label}</small>
                    <strong>{it.value}</strong>
                  </span>
                </>
              )
              return it.href ? (
                <a key={it.label} className="card contact-item reveal" style={{ '--d': `${i * 70}ms` }} href={it.href} target={it.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{inner}</a>
              ) : (
                <div key={it.label} className="card contact-item reveal" style={{ '--d': `${i * 70}ms` }}>{inner}</div>
              )
            })}
          </div>

          <form className="card form reveal" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="name">Your Name</label>
              <input id="name" name="name" type="text" placeholder="Enter your name" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="email">Email Address</label>
              <input id="email" name="email" type="email" placeholder="Enter your email" autoComplete="email" required />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" placeholder="Tell me about the opportunity..." required />
            </div>
            <button type="submit" className="btn primary"><FiSend /> Send Message</button>
            {error && <p className="form-error" role="alert">{error}</p>}
            <p className="form-note">This opens your email app with the message ready to send.</p>
          </form>
        </div>
      </div>
    </section>
  )
}
