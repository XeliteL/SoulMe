import AnimeSection from "../AnimeSection"

const Seasons = ({ episodes }: { episodes: number }) => (
  <AnimeSection title="Сезоны и серии">
    <p>Всего серий — {episodes}</p>
  </AnimeSection>
)

export default Seasons
