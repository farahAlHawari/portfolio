import { Footer } from "./components/Footer"
import { Header } from "./components/Header"
import { ScrollUp } from "./components/ScrollUp"
import { About } from "./sections/About"
import { Contact } from "./sections/Contact"
import { Hero } from "./sections/Hero"
import { Projects } from "./sections/Projects"
import { Services } from "./sections/Services"
import { Skills } from "./sections/Skills"

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ScrollUp />
    </>
  )
}
