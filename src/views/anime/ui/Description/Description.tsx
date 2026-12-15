import AnimeSection from "../AnimeSection"

const Description = ({ text }: { text: string }) => (
  <AnimeSection title="Описание">
    <p>{text}</p>
  </AnimeSection>
)

export default Description
