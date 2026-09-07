import { ArrowRight, BrainCircuit, CheckCircle2, Code2, Smartphone, X } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"
import { portfolioConfig } from "../config/portfolio.config"

const icons=[Code2,Smartphone,BrainCircuit]

export function Services(){
  const [active,setActive]=useState<number|null>(null)
  const service=active===null?null:portfolioConfig.services[active]
  return <section className="services section" id="services">
    <h2 className="section-title">Services</h2>
    <span className="section-subtitle">What I offer</span>

    <div className="services-container container grid">
      {portfolioConfig.services.map((item,i)=>{
        const Icon=icons[i]??Code2
        return <motion.article className="services-content" key={item.title}
          initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}}
          transition={{delay:i*.08,duration:.45,ease:[.22,1,.36,1]}}
          whileHover={{y:-5}}>
          <div>
            <Icon className="services-icon" size={31}/>
            <h3 className="services-title">{item.title}</h3>
          </div>
          <button className="button button-flex button-small button-link" onClick={()=>setActive(i)}>
            View more <ArrowRight className="button-icon" size={16}/>
          </button>
        </motion.article>
      })}
    </div>

    <AnimatePresence>
      {service&&<motion.div className="services-modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setActive(null)}>
        <motion.div className="services-modal-content" initial={{opacity:0,scale:.94,y:18}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:.96,y:12}} transition={{duration:.25}} onClick={e=>e.stopPropagation()}>
          <button className="services-modal-close" onClick={()=>setActive(null)} aria-label="Close service details"><X size={22}/></button>
          <h4 className="services-modal-title">{service.title}</h4>
          <p className="services-modal-description">{service.description}</p>
          <ul className="services-modal-list">
            {service.items.map(item=><li key={item}><CheckCircle2 size={17}/><span>{item}</span></li>)}
          </ul>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  </section>
}
