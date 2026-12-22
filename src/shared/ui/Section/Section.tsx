import { ReactElement, ReactNode } from "react"
import classNames from "classnames"

import { useBaseId } from "@/shared/lib/useBaseId"

import "./Section.scss"

interface SectionProps {
  className?: string
  title?: string
  subtitle?: string
  titleAs?: "h1" | "h2"
  id?: string
  ariaLabelledby?: string
  description?: string
  actions?: ReactElement
  isActionsHiddenOnMobile?: boolean
  hasContainer?: boolean
  isTitleHidden?: boolean
  children?: ReactNode
}

const Section = ({
  className,
  title,
  subtitle,
  titleAs = "h2",
  description,
  actions,
  id,
  ariaLabelledby,
  isActionsHiddenOnMobile = false,
  hasContainer = true,
  isTitleHidden = false,
  children,
}: SectionProps) => {
  const headingId = useBaseId()
  const TitleTag = titleAs

  return (
    <section
      className={classNames(className, "section", {
        container: hasContainer,
      })}
      aria-labelledby={ariaLabelledby ?? (title ? headingId : undefined)}
      id={id}
    >
      {(title || description || actions) && (
        <header
          className={classNames("section__header", {
            "visually-hidden": isTitleHidden && !description && !actions,
          })}
        >
          <div className="section__info">
            {title && (
              <TitleTag
                className={classNames("section__title h3", {
                  "visually-hidden": isTitleHidden,
                })}
                id={headingId}
              >
                {title}
                {subtitle && (
                  <span className="section__subtitle">{subtitle}</span>
                )}
              </TitleTag>
            )}
            {description && (
              <div className="section__description">
                <p>{description}</p>
              </div>
            )}
          </div>
          {actions && (
            <div
              className={classNames("section__actions", {
                "hidden-mobile": isActionsHiddenOnMobile,
              })}
            >
              {actions}
            </div>
          )}
        </header>
      )}
      <div className="section__body">{children}</div>
    </section>
  )
}

export default Section
