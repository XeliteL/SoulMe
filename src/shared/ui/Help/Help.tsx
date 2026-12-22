import classNames from "classnames"

import Icon from "@/shared/ui/Icon"
import Popover from "@/shared/ui/Popover"

import "./Help.scss"

interface BaseHelpProps {
  className?: string
  label: string
  placement?: "top" | "bottom"
}

type HelpProps = BaseHelpProps &
  (
    | {
        variant: "solo"
        text: string
        information?: never
      }
    | {
        variant?: ""
        information: {
          label: string
          description: string
        }[]
        text?: never
      }
  )

const Help = ({
  className,
  label,
  variant = "",
  placement = "top",
  text,
  information = [],
}: HelpProps) => {
  return (
    <Popover
      className={classNames("help", className, {
        "help--bottom": placement === "bottom",
      })}
      panelClassName={classNames("help__panel", {
        "help__panel--solo": variant === "solo",
      })}
      label={label}
      placement={placement}
      trigger={<Icon className="help__icon" name="information" />}
    >
      {variant === "solo"
        ? text
        : information.map((item) => (
            <span key={item.label}>
              <strong>{item.label}</strong> - {item.description}
            </span>
          ))}
    </Popover>
  )
}

export default Help
