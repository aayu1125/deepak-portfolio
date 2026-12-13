import { FiGithub, FiInstagram, FiMail } from 'react-icons/fi'
import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <a href="#top" className="brand">
            <span className="brand-mark">{profile.initials}</span>
            <span className="brand-name">{profile.name}</span>
          </a>
          <p className="foot-text">Full-stack developer in the making, based in {profile.location}.</p>
        </div>
        <nav className="foot-links" aria-label="Footer">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
          <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><FiInstagram /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><FiMail /></a>
        </div>
      </div>
      <div className="container foot-bottom">© {new Date().getFullYear()} {profile.name}. All rights reserved.</div>
    </footer>
  )
}
