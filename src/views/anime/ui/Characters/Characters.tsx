import Image from "next/image"

import { getCharacters } from "@/entities/anime"
import { SliderNavigation, SliderRoot, SliderTrack } from "@/shared/ui/Slider"

import AnimeSection from "../AnimeSection"

import "./Characters.scss"

const Characters = ({ animeId }: { animeId: string }) => {
  const characters = getCharacters(animeId)

  if (!characters.length) return null

  return (
    <SliderRoot>
      <AnimeSection
        className="characters"
        id="characters"
        title="Персонажи"
        actions={
          <SliderNavigation variant="round-tile" hasPagination={false} />
        }
        isActionsHiddenOnMobile
      >
        <SliderTrack variant="characters">
          {characters.map(({ id, name }) => (
            <div className="characters__item" key={id}>
              <Image
                className="characters__portrait"
                src={`/images/characters/${id}.webp`}
                alt={name}
                width={120}
                height={120}
                unoptimized
              />
            </div>
          ))}
        </SliderTrack>
      </AnimeSection>
    </SliderRoot>
  )
}

export default Characters
