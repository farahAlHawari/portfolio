import { BriefcaseBusiness, CalendarDays, GraduationCap } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"
import { useState } from "react"
import { portfolioConfig } from "../config/portfolio.config"

type JourneyTab = "education" | "experience"

export function Journey() {
  const [tab, setTab] = useState<JourneyTab>("education")
  const reduceMotion = useReducedMotion()
  const items = portfolioConfig.journey[tab]

  return (
    <div className="qualification-block">
      <h3 className="skills-subsection-title">Qualification</h3>
      <span className="skills-subsection-subtitle">My personal journey</span>

      <div className="qualification-container">
        <div className="qualification-tabs" role="tablist" aria-label="Qualification timeline">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "education"}
            className={tab === "education" ? "qualification-button button-flex qualification-active" : "qualification-button button-flex"}
            onClick={() => setTab("education")}
          >
            <GraduationCap className="qualification-icon" size={22} />
            Education
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === "experience"}
            className={tab === "experience" ? "qualification-button button-flex qualification-active" : "qualification-button button-flex"}
            onClick={() => setTab("experience")}
          >
            <BriefcaseBusiness className="qualification-icon" size={22} />
            Development
          </button>
        </div>

        <div className="qualification-viewport">
          <div className="qualification-sections" key={tab}>
            <div className="qualification-content qualification-active">
              {items.map((item, i) => {
                const left = i % 2 === 0
                const slideX = left ? -78 : 78

                return (
                  <motion.div
                    className={`qualification-data ${left ? "qualification-data-left" : "qualification-data-right"}`}
                    key={`${tab}-${item.title}-${i}`}
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: slideX }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.22 }}
                    transition={{
                      delay: reduceMotion ? 0 : i * 0.1,
                      duration: reduceMotion ? 0.18 : 0.58,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {left ? (
                      <>
                        <div className="qualification-copy">
                          <h3 className="qualification-title">{item.title}</h3>
                          <span className="qualification-subtitle">{item.place}</span>
                          <p className="qualification-description">{item.description}</p>
                          <div className="qualification-calendar"><CalendarDays size={14} />{item.date}</div>
                        </div>
                        <div className="qualification-marker" aria-hidden="true">
                          <span className="qualification-rounder" />
                          {i < items.length - 1 && <span className="qualification-line" />}
                        </div>
                        <div className="qualification-spacer" />
                      </>
                    ) : (
                      <>
                        <div className="qualification-spacer" />
                        <div className="qualification-marker" aria-hidden="true">
                          <span className="qualification-rounder" />
                          {i < items.length - 1 && <span className="qualification-line" />}
                        </div>
                        <div className="qualification-copy">
                          <h3 className="qualification-title">{item.title}</h3>
                          <span className="qualification-subtitle">{item.place}</span>
                          <p className="qualification-description">{item.description}</p>
                          <div className="qualification-calendar"><CalendarDays size={14} />{item.date}</div>
                        </div>
                      </>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
