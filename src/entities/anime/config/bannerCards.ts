import type { AnimeBannerData } from "../model/types"

export const bannerCards: AnimeBannerData[] = [
  {
    animeId: "soul-eater",
    description:
      "Для борьбы со злобным Кишином, который может ввергнуть мир в пучину безумия, Шинигами-сама создаёт Академию — место, где проходит совместное обучение Оружий и Повелителей. Первые являются тем самым оружием, которое позволит остановить гибель мира; вторые — те, кто будет управлять этим оружием. Косу Смерти можно создать, если оружие съест 99 злых душ, готовых стать Кишином, и 1 душу ведьмы, а потому все повелители активно соревнуются в создании Косы Смерти. Ну что, вы готовы окунуться в мир приключений?",
    imgSrc: "/images/animeBanners/soulEater.jpg",
  },
  {
    animeId: "bocchi-the-rock",
    description:
      "Крайне тревожная и социально неловкая Хитори Гото мечтает стать рок-музыкантом, несмотря на все трудности, и в то же время хочет однажды завести друзей. Ей внезапно предоставляется шанс сделать это после того, как другая девушка, Нидзика Идзити, приглашает её стать участницей своей недавно созданной группы «Жгут».",
    imgSrc: "/images/animeBanners/bocciTheRock.jpg",
  },
  {
    animeId: "chainsaw-man",
    description:
      "Когда отец Денджи умер, он остался с огромным долгом. Благодаря псу-демону по имени Почита,  он научился выживать, выполняя случайные работы и убивая демонов. В момент предательства якудза он умирает от рук демона-зомби, Почита жертвует собой, чтобы спасти Денджи. После возрождения он становится гибридом человека и демона, став известным как Человек-бензопила.",
    imgSrc: "/images/animeBanners/chainsawman.jpg",
  },
  {
    animeId: "frieren",
    description:
      "Фрирен — член команды, одолевшей Короля Демонов. Она не герой, а — маг, и не человек, а — эльф, практически ничего не роднит её с остальными членами группы, к тому же ей отмерен гораздо больший жизненный срок, и ей суждено пережить своих былых товарищей...",
    imgSrc: "/images/animeBanners/frieren.jpg",
  },
  {
    animeId: "one-piece",
    description:
      "Последние слова, произнесённые Королем Пиратов Гол Д. Роджером перед казнью, вдохновили многих выйти в море: «Мои сокровища? Я завещаю их тому, кто сможет их найти. Ищите! Я все оставил в одном месте!». Лишённые сна и покоя люди ринулись на Гранд Лайн, самое опасное место в мире. Так началась великая эра пиратов...",
    imgSrc: "/images/animeBanners/onePiece.jpg",
  },
]

const heroFiles: Record<string, string> = {
  "berserk-season2": "berserk-season2.dd50ec4c.webp",
  "bleach-season5": "bleach-season5.a5de5c36.webp",
  "higurashi-season4": "higurashi-season4.2129466a.webp",
  "mushoku-tensei-part2": "mushoku-tensei-part2.a624ba3d.webp",
  "one-piece-film-1": "one-piece-film-1.65dc4c27.webp",
  "one-piece-film-5": "one-piece-film-5.fecb660c.webp",
  "one-piece-film-6": "one-piece-film-6.24059cd5.webp",
  "one-punch-man-season3-part2": "one-punch-man-season3-part2.00825bf6.webp",
  "sound-euphonium-season2": "sound-euphonium-season2.9e06f6bc.webp",
}

export const getHeroBannerSrc = (animeId: string) =>
  bannerCards.find((card) => card.animeId === animeId)?.imgSrc ??
  `/images/animeBanners/hero/${heroFiles[animeId] ?? `${animeId}.webp`}`
