import type { ReactNode } from "react"
import classNames from "classnames"

import "./AnimeSection.scss"

interface AnimeSectionProps {
  title: string
  isTitleHidden?: boolean
  children: ReactNode
}

const AnimeSection = ({
  title,
  isTitleHidden,
  children,
}: AnimeSectionProps) => (
  <section className="anime-section">
    <h2
      className={classNames("anime-section__title", {
        "visually-hidden": isTitleHidden,
      })}
    >
      {title}
    </h2>
    {children}
  </section>
)

export default AnimeSection
