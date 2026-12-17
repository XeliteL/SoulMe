import AnimeSection from "../AnimeSection"

import "./Description.scss"

interface DescriptionProps {
  text: string
}

const Description = ({ text }: DescriptionProps) => (
  <AnimeSection title="Описание">
    <p className="description">{text}</p>
  </AnimeSection>
)

export default Description
