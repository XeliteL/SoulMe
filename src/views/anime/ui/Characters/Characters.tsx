import Image from "next/image"

import { getCharacters } from "@/entities/anime"
import Popover from "@/shared/ui/Popover"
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
        title="Персонажи франшизы"
        actions={
          <SliderNavigation variant="round-tile" hasPagination={false} />
        }
        isActionsHiddenOnMobile
      >
        <SliderTrack variant="characters">
          {characters.map(({ id, name, description }) => (
            <div className="characters__item" key={id}>
              <Popover
                label={name}
                trigger={
                  <Image
                    className="characters__portrait"
                    src={`/images/characters/${id}.webp`}
                    alt={name}
                    width={120}
                    height={120}
                    unoptimized
                  />
                }
                placement="bottom"
              >
                <div className="characters__popover">
                  <h5 className="characters__name">{name}</h5>
                  <div className="characters__description">{description}</div>
                </div>
              </Popover>
            </div>
          ))}
        </SliderTrack>
      </AnimeSection>
    </SliderRoot>
  )
}

export default Characters
