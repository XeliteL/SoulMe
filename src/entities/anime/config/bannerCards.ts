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

const additionalHeroIds = [
  "5-centimeters-per-second",
  "akira",
  "another",
  "beck",
  "berserk",
  "black-clover-season2",
  "bleach",
  "bungo-stray-dogs",
  "bunny-girl-senpai",
  "chainsaw-man-assassins",
  "chainsaw-man-reze",
  "chuunibyou",
  "clannad-after-story",
  "code-geass",
  "dandadan",
  "death-note",
  "delicious-in-dungeon",
  "devilman-crybaby",
  "fruits-basket",
  "ghost-in-the-shell",
  "goblin-slayer",
  "grand-blue",
  "gurren-lagann",
  "hellsing-ultimate",
  "higurashi",
  "howls-moving-castle",
  "k-on",
  "k-on-live-house",
  "kaguya-sama",
  "kamisama-kiss",
  "konosuba",
  "konosuba-season2-ova",
  "monster",
  "mushoku-tensei",
  "my-dress-up-darling",
  "nana",
  "natsume-yuujinchou",
  "one-punch-man",
  "overlord",
  "plastic-memories",
  "psycho-pass",
  "re-zero",
  "sound-euphonium",
  "spy-x-family",
  "the-apothecary-diaries",
  "tokyo-ghoul",
  "toradora",
  "violet-evergarden",
]

export const heroBanners = [
  ...bannerCards,
  ...additionalHeroIds.map((animeId) => ({
    animeId,
    imgSrc: `/images/animeBanners/hero/${animeId}.webp`,
  })),
]
