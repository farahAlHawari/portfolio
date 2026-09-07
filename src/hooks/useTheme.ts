import { useEffect, useState } from "react"
export type Theme = "light" | "dark"
export function useTheme(){
  const getInitial=():Theme=>{
    const saved=localStorage.getItem("portfolio-theme") as Theme | null
    if(saved) return saved
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  }
  const [theme,setTheme]=useState<Theme>(getInitial)
  useEffect(()=>{
    document.documentElement.dataset.theme=theme
    localStorage.setItem("portfolio-theme",theme)
  },[theme])
  return {theme,toggleTheme:()=>setTheme(t=>t==="light"?"dark":"light")}
}
