import AnimeSection from "../AnimeSection"

interface DescriptionProps {
  text: string
}

const Description = ({ text }: DescriptionProps) => (
  <AnimeSection title="Описание">
    <p>{text}</p>
  </AnimeSection>
)

export default Description
