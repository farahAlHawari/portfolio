import { ArrowUp } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"

export function ScrollUp(){
  const [show,setShow]=useState(false)
  useEffect(()=>{
    const onScroll=()=>setShow(window.scrollY>=560)
    onScroll(); window.addEventListener("scroll",onScroll,{passive:true})
    return ()=>window.removeEventListener("scroll",onScroll)
  },[])
  return <AnimatePresence>{show&&<motion.a
    href="#home"
    className="scroll-up"
    aria-label="Back to top"
    initial={{opacity:0,y:12,scale:.9}}
    animate={{opacity:1,y:0,scale:1}}
    exit={{opacity:0,y:12,scale:.9}}
    whileHover={{y:-3}}
    transition={{duration:.22}}
  ><ArrowUp size={19}/></motion.a>}</AnimatePresence>
}
