import { BriefcaseBusiness, Code2, FolderKanban, Home, Menu, MessageCircle, UserRound, X } from "lucide-react"
import { useState } from "react"
import { portfolioConfig } from "../config/portfolio.config"
import { useActiveSection } from "../hooks/useActiveSection"
import { ThemeToggle } from "./ThemeToggle"

const items = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: UserRound },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "services", label: "Services", icon: BriefcaseBusiness },
  { id: "projects", label: "Portfolio", icon: FolderKanban },
  { id: "contact", label: "Contact me", icon: MessageCircle }
]

export function Header() {
  const active = useActiveSection(items.map((item) => item.id))
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="nav container">
        <a className="nav-logo" href="#home">{portfolioConfig.profile.firstName}</a>

        <nav className={open ? "nav-menu show-menu" : "nav-menu"} aria-label="Primary navigation">
          <div className="nav-list">
            {items.map(({ id, label, icon: Icon }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className={active === id ? "nav-link active-link" : "nav-link"}
              >
                <Icon className="nav-icon" size={19} />
                <span>{label}</span>
              </a>
            ))}
          </div>

          <button className="nav-close" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={22} />
          </button>
        </nav>

        <div className="nav-btns">
          <ThemeToggle />
          <button className="nav-toggle" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={21} />
          </button>
        </div>
      </div>
    </header>
  )
}
