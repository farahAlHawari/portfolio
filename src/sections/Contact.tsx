import { AtSign, MapPinned, PhoneCall } from "lucide-react"
import { Reveal } from "../components/Reveal"
import { portfolioConfig } from "../config/portfolio.config"

export function Contact() {
  const { profile } = portfolioConfig
  const phoneHref = `tel:${profile.phone.replace(/\s+/g, "")}`

  return (
    <section className="contact section" id="contact">
      <h2 className="section-title">Contact Me</h2>
      <span className="section-subtitle">Let’s start a conversation</span>

      <div className="contact-simple container">
        <Reveal className="contact-simple-card">
          <a
            className="contact-simple-item contact-link-card"
            href={`mailto:${profile.email}`}
            aria-label={`Send an email to ${profile.email}`}
          >
            <div className="contact-simple-icon" aria-hidden="true">
              <AtSign size={27} />
            </div>

            <div className="contact-simple-content">
              <span className="contact-simple-label">Email</span>
              <span className="contact-simple-value">{profile.email}</span>
              <span className="contact-simple-hint">Open your email app</span>
            </div>
          </a>

          <a
            className="contact-simple-item contact-link-card"
            href={phoneHref}
            aria-label={`Call ${profile.phone}`}
          >
            <div className="contact-simple-icon" aria-hidden="true">
              <PhoneCall size={27} />
            </div>

            <div className="contact-simple-content">
              <span className="contact-simple-label">Phone</span>
              <span className="contact-simple-value">{profile.phone}</span>
              <span className="contact-simple-hint">Call or open your phone app</span>
            </div>
          </a>

          <div className="contact-simple-item contact-location-item">
            <div className="contact-simple-icon" aria-hidden="true">
              <MapPinned size={27} />
            </div>

            <div className="contact-simple-content">
              <span className="contact-simple-label">Location</span>
              <span className="contact-simple-value contact-static-value">
                {profile.location}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
