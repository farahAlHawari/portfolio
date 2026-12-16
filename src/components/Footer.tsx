import { Github, Linkedin, Mail } from "lucide-react"
import { portfolioConfig } from "../config/portfolio.config"

export function Footer() {
  const { profile, social } = portfolioConfig

  return (
    <footer className="footer">
      <div className="footer-bg">
        <div className="footer-container container grid">
          <div>
            <h1 className="footer-title">{profile.firstName}</h1>
            <span className="footer-subtitle">{profile.role}</span>
          </div>

          <ul className="footer-links">
            <li><a href="#services">Services</a></li>
            <li><a href="#projects">Portfolio</a></li>
            <li><a href="#contact">Contact me</a></li>
          </ul>

          <div className="footer-socials">
            {social.linkedin && (
              <a href={social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
            )}
            <a href={social.github} target="_blank" rel="noreferrer"><Github size={20} /></a>
            <a href={social.email}><Mail size={20} /></a>
          </div>
        </div>

        <p className="footer-copy">© {new Date().getFullYear()} Farah Al Hawari. All rights reserved.</p>
      </div>
    </footer>
  )
}
