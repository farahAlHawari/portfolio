import {
  BrainCircuit,
  ChevronDown,
  Code2,
  GitBranch,
  Layers3,
  Smartphone,
  UsersRound,
} from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"
import { Reveal } from "../components/Reveal"
import { portfolioConfig } from "../config/portfolio.config"
import { Journey } from "./Journey"

const icons = [Code2, Smartphone, Layers3, BrainCircuit, GitBranch, UsersRound]

export function Skills() {
  const [open, setOpen] = useState(-1)

  return (
    <section className="skills section" id="skills">
      <h2 className="section-title">Skills</h2>
      <span className="section-subtitle">Technologies and engineering fundamentals</span>

      <div className="skills-container container grid">
        {portfolioConfig.skills.map((group, index) => {
          const Icon = icons[index] ?? Code2
          const isOpen = open === index

          return (
            <Reveal key={group.title} delay={index * 0.04}>
              <div className={isOpen ? "skills-content skills-open" : "skills-content skills-close"}>
                <button
                  className="skills-header"
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <Icon className="skills-icon" size={26} />
                  <span className="skills-heading-copy">
                    <span className="skills-title">{group.title}</span>
                    <span className="skills-subtitle">{group.subtitle}</span>
                  </span>
                  <motion.span className="skills-arrow" animate={{ rotate: isOpen ? 180 : 0 }}>
                    <ChevronDown size={21} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="skills-list skills-chip-list"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {group.skills.map((skill) => (
                        <span className="skill-chip" key={skill}>
                          {skill}
                        </span>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          )
        })}
      </div>

      <div className="container">
        <Journey />
      </div>
    </section>
  )
}
