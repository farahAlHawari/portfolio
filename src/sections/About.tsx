import { Download } from "lucide-react"
import { Reveal } from "../components/Reveal"
import { portfolioConfig } from "../config/portfolio.config"

export function About() {
  const { profile } = portfolioConfig

  return (
    <section className="about section" id="about">
      <h2 className="section-title">About Me</h2>
      <span className="section-subtitle">My introduction</span>

      <div className="about-container container grid">
        <Reveal className="about-img-wrap">
          <img
            src={profile.aboutAvatar}
            alt={`${profile.name} profile`}
            className="about-img"
          />
        </Reveal>

        <Reveal delay={0.08} className="about-data">
          <p className="about-description">
            {profile.bio}
          </p>

          <div className="about-info">
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <span className="about-info-title">
                  {stat.value}
                </span>

                <span className="about-info-name">
                  {stat.label.split("\n").map((line, index) => (
                    <span key={index}>
                      {line}
                      {index === 0 && <br />}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </div>

          <div className="about-buttons">
            <a
              className="button button-flex"
              href={profile.cv.path}
              download={profile.cv.filename}
            >
              Download CV
              <Download className="button-icon" size={18} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
