import { HTMLAttributeAnchorTarget, MouseEventHandler, type Ref } from "react"
import classNames from "classnames"
import Link from "next/link"

import Icon, { IconName } from "@/shared/ui/Icon"

import "./Button.scss"

interface ButtonProps {
  className?: string
  type?: "button" | "submit" | "reset"
  href?: string
  name?: string
  value?: string
  target?: HTMLAttributeAnchorTarget
  variant?:
    | ""
    | "transparent"
    | "black-10"
    | "black-09"
    | "black-08"
    | "black-07"
    | "black-06"
    | "black-05"
  label?: string
  mobileLabel?: string
  isLabelHidden?: boolean
  isPressed?: boolean
  iconName?: IconName
  iconPosition?: "before" | "after"
  hasFillIcon?: boolean
  disabled?: boolean
  isExpanded?: boolean
  controls?: string
  ref?: Ref<HTMLButtonElement>
  onClick?: MouseEventHandler<HTMLButtonElement>
}

const Button = ({
  className,
  type = "button",
  href,
  target,
  name,
  value,
  variant = "",
  label,
  mobileLabel,
  isLabelHidden = false,
  isPressed,
  iconName,
  iconPosition = "before",
  hasFillIcon,
  disabled,
  isExpanded,
  controls,
  ref,
  onClick,
}: ButtonProps) => {
  const title = isLabelHidden ? label : undefined
  const commonProps = {
    className: classNames(className, "button", {
      [`button--${variant}`]: variant,
    }),
    title,
    "aria-label": title,
    name,
    value,
  }
  const iconComponent = iconName && (
    <Icon className="button__icon" name={iconName} hasFill={hasFillIcon} />
  )
  const content = (
    <>
      {iconPosition === "before" && iconComponent}
      {!isLabelHidden && (
        <span className="button__label">
          {mobileLabel ? (
            <>
              <span className="hidden-mobile">{label}</span>
              <span className="visible-mobile">{mobileLabel}</span>
            </>
          ) : (
            label
          )}
        </span>
      )}
      {iconPosition === "after" && iconComponent}
    </>
  )

  if (!href) {
    return (
      <button
        type={type}
        disabled={disabled}
        aria-expanded={isExpanded}
        aria-controls={controls}
        onClick={onClick}
        ref={ref}
        aria-pressed={isPressed}
        {...commonProps}
      >
        {content}
      </button>
    )
  }

  const isExternal = !href.startsWith("/") || target === "_blank"

  if (isExternal) {
    const rel = target === "_blank" ? "noopener noreferrer" : undefined

    return (
      <a href={href} target={target} rel={rel} {...commonProps}>
        {content}
      </a>
    )
  }

  return (
    <Link href={href} target={target} {...commonProps}>
      {content}
    </Link>
  )
}

export default Button
