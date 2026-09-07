import {
  ArrowDown,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Mouse,
} from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"
import { portfolioConfig } from "../config/portfolio.config"

const blobPath =
  "M190.312 36.4879C206.582 62.1187 201.309 102.826 182.328 134.186C163.346 165.547 130.807 187.559 100.226 186.353C69.6454 185.297 41.0228 161.023 21.7403 129.362C2.45775 97.8511 -7.48481 59.1033 6.67581 34.5279C20.9871 10.1032 59.7028 -0.149132 97.9666 0.00163737C136.23 0.303176 174.193 10.857 190.312 36.4879Z"

export function Hero() {
  const { profile, social } = portfolioConfig
  const reduceMotion = useReducedMotion()

  return (
    <section className="home section" id="home">
      <div className="home-container container grid">
        <div className="home-content grid">
          <div className="home-social">
            <a
              className="home-social-icon"
              href={social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={21} />
            </a>

            <a
              className="home-social-icon"
              href={social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={21} />
            </a>

            <a
              className="home-social-icon"
              href={social.email}
              aria-label="Email"
            >
              <Mail size={21} />
            </a>
          </div>

          <motion.div
            className="home-img"
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    scale: 0.9,
                  }
            }
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <svg
              className="home-blob"
              viewBox="0 0 200 187"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label={`${profile.firstName} profile`}
            >
              <defs>
                <clipPath id="home-blob-clip">
                  <path d={blobPath} />
                </clipPath>
              </defs>

              <path
                className="home-blob-background"
                d={blobPath}
              />

              <image
                className="home-blob-img"
                x="-6"
                y="-5"
                width="212"
                height="198"
                href={profile.avatar}
                preserveAspectRatio="xMidYMid slice"
                clipPath="url(#home-blob-clip)"
              />
            </svg>
          </motion.div>

          <motion.div
            className="home-data"
            initial={reduceMotion ? false : "hidden"}
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.1,
                  delayChildren: 0.08,
                },
              },
            }}
          >
            <motion.h1
              className="home-title"
              variants={{
                hidden: {
                  opacity: 0,
                  y: 20,
                },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.55,
                  },
                },
              }}
            >
              Hi, I'm {profile.firstName}
            </motion.h1>

            <motion.h3
              className="home-subtitle"
              variants={{
                hidden: {
                  opacity: 0,
                  y: 18,
                },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.55,
                  },
                },
              }}
            >
              {profile.role}
            </motion.h3>

            <motion.p
              className="home-description"
              variants={{
                hidden: {
                  opacity: 0,
                  y: 16,
                },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.55,
                  },
                },
              }}
            >
              {profile.intro}
            </motion.p>

            <motion.a
              className="button button-flex"
              href="#contact"
              variants={{
                hidden: {
                  opacity: 0,
                  y: 12,
                },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.5,
                  },
                },
              }}
            >
              Contact Me
              <ArrowRight
                className="button-icon"
                size={18}
              />
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          className="home-scroll"
          animate={
            reduceMotion
              ? undefined
              : {
                  y: [0, 5, 0],
                }
          }
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: "easeInOut",
          }}
        >
          <a
            href="#about"
            className="home-scroll-button button-flex"
          >
            <Mouse
              className="home-scroll-mouse"
              size={24}
            />

            <span className="home-scroll-name">
              Scroll down
            </span>

            <ArrowDown
              className="home-scroll-arrow"
              size={18}
            />
          </a>
        </motion.div>
      </div>
    </section>
  )
}