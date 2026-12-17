import type { ReactNode } from "react"
import Image from "next/image"

import "./AnimeBanner.scss"

interface AnimeBannerProps {
  variant: "catalog" | "hero"
  title: string
  imgSrc: string
  description?: string
  loading?: "eager" | "lazy"
  actions: ReactNode
}

const AnimeBanner = ({
  variant,
  title,
  imgSrc,
  description,
  loading,
  actions,
}: AnimeBannerProps) => {
  const Heading = variant === "hero" ? "h1" : "h2"

  return (
    <div className={`anime-banner anime-banner--${variant}`}>
      <Image
        className="anime-banner__image"
        src={imgSrc}
        fill
        sizes="100vw"
        quality={variant === "catalog" ? 82 : undefined}
        loading={loading}
        fetchPriority={loading === "eager" ? "high" : undefined}
        alt=""
      />
      <div className="anime-banner__body">
        <Heading className="h2">{title}</Heading>
        {description && (
          <p className="anime-banner__description hidden-mobile">
            {description}
          </p>
        )}
      </div>
      {actions}
    </div>
  )
}

export default AnimeBanner
