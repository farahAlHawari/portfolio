import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"
import { portfolioConfig } from "../config/portfolio.config"

export function Projects() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const projects = portfolioConfig.projects
  const p = projects[index]

  const move = (d: number) => {
    setDir(d)
    setIndex((v) => (v + d + projects.length) % projects.length)
  }

  const go = (i: number) => {
    if (i === index) return
    setDir(i > index ? 1 : -1)
    setIndex(i)
  }

  const hasDemo = Boolean(p.demo?.trim())
  const hasGithub = Boolean(p.github?.trim())

  return (
    <section className="portfolio section" id="projects">
      <h2 className="section-title">Portfolio</h2>
      <span className="section-subtitle">Most recent work</span>

      <div className="portfolio-container container">
        <button
          className="portfolio-arrow portfolio-prev"
          onClick={() => move(-1)}
          aria-label="Previous project"
        >
          <ChevronLeft size={30} />
        </button>

        <div className="portfolio-viewport">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              className="portfolio-content grid"
              key={p.title}
              custom={dir}
              initial={{ opacity: 0, x: dir * 70 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -dir * 70 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={(_, info) => {
                if (info.offset.x < -55) move(1)
                else if (info.offset.x > 55) move(-1)
              }}
            >
              <motion.img
                src={p.image}
                alt={p.title}
                className={p.title === "Sakan Go Mobile App" ? "portfolio-img portfolio-img-mobile" : "portfolio-img"}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.42 }}
              />

              <motion.div
                className="portfolio-data"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.38 }}
              >
                <h3 className="portfolio-title">{p.title}</h3>
                <p className="portfolio-description">{p.description}</p>

                <div className="portfolio-tech">
                  {p.technologies.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

                <div className="portfolio-actions">
                  {hasDemo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="button button-small button-flex"
                      title="Open live demo"
                    >
                      Demo
                      <ExternalLink className="button-icon" size={16} />
                    </a>
                  )}

                  {hasGithub && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="button button-small button-flex button-secondary"
                      title="View source code on GitHub"
                    >
                      Source Code
                      <Github className="button-icon" size={16} />
                    </a>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          className="portfolio-arrow portfolio-next"
          onClick={() => move(1)}
          aria-label="Next project"
        >
          <ChevronRight size={30} />
        </button>

        <div className="portfolio-pagination">
          {projects.map((_, i) => (
            <button
              onClick={() => go(i)}
              className={i === index ? "portfolio-bullet active" : "portfolio-bullet"}
              key={i}
              aria-label={`Go to project ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
