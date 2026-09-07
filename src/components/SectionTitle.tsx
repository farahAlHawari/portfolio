import { Reveal } from "./Reveal"

export function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <Reveal className="section-heading">
      <span>{subtitle}</span>
      <h2>{title}</h2>
    </Reveal>
  )
}
