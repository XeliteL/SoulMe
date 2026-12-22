import { type Anime, animeItems, AnimePosterCard } from "@/entities/anime"
import { pluralize } from "@/shared/lib/format"
import { SliderNavigation, SliderRoot, SliderTrack } from "@/shared/ui/Slider"

import AnimeSection from "../AnimeSection"

interface RelatedProps {
  anime: Anime
}

const Related = ({ anime }: RelatedProps) => {
  const releases = animeItems
    .filter(
      (item) => item.franchiseId === anime.franchiseId && item.id !== anime.id,
    )
    .sort(
      (a, b) =>
        (a.released?.dateTime ?? "9999").localeCompare(
          b.released?.dateTime ?? "9999",
        ) || a.seasonNumber - b.seasonNumber,
    )

  if (!releases.length) return null

  return (
    <SliderRoot>
      <AnimeSection
        title="Связанное"
        subtitle={pluralize(
          releases.length,
          { one: "тайтл", few: "тайтла", other: "тайтлов" },
          "ru",
        )}
        actions={
          <SliderNavigation variant="round-tile" hasPagination={false} />
        }
        isActionsHiddenOnMobile
      >
        <SliderTrack>
          {releases.map((item) => (
            <AnimePosterCard {...item} key={item.id} />
          ))}
        </SliderTrack>
      </AnimeSection>
    </SliderRoot>
  )
}

export default Related
