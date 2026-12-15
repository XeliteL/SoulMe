import type { ReactNode } from "react"

import "./AnimeSection.scss"

interface AnimeSectionProps {
  title: string
  children: ReactNode
}

const AnimeSection = ({ title, children }: AnimeSectionProps) => (
  <section className="anime-section">
    <h2 className="anime-section__title">{title}</h2>
    {children}
  </section>
)

export default AnimeSection
