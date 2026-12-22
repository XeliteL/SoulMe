import type { ComponentProps } from "react"
import classNames from "classnames"

import Section from "@/shared/ui/Section"

import "./AnimeSection.scss"

type AnimeSectionProps = Pick<
  ComponentProps<typeof Section>,
  | "className"
  | "id"
  | "title"
  | "subtitle"
  | "actions"
  | "isTitleHidden"
  | "isActionsHiddenOnMobile"
  | "children"
>

const AnimeSection = ({ className, ...props }: AnimeSectionProps) => (
  <Section
    {...props}
    className={classNames(className, "anime-section")}
    hasContainer={false}
  />
)

export default AnimeSection
