import AnimeSection from "../AnimeSection"

interface SeasonsProps {
  episodes: number
}

const Seasons = ({ episodes }: SeasonsProps) => (
  <AnimeSection title="Сезоны и серии">
    <p>Всего серий — {episodes}</p>
  </AnimeSection>
)

export default Seasons
