import { shikimoriRatings } from "./shikimoriRatings"
interface ExternalRatings {
  shikimori?: { id: number; value: number }
  aniList?: { id: number; meanScore: number }
  imdb?: { id: string; value: number; votes: number }
  rottenTomatoes?: { path: string; critics?: number; audience?: number }
}

const ratings: Record<string, ExternalRatings | undefined> = {
  "soul-eater": {
    aniList: { id: 3588, meanScore: 78 },
    imdb: { id: "tt1214085", value: 7.7, votes: 17719 },
    rottenTomatoes: { path: "tv/soul_eater", critics: 100, audience: 78 },
  },
  "k-on": {
    aniList: { id: 5680, meanScore: 78 },
    imdb: { id: "tt1410218", value: 7.9, votes: 6190 },
  },
  "gurren-lagann": {
    aniList: { id: 2001, meanScore: 85 },
    imdb: { id: "tt0948103", value: 8.3, votes: 28580 },
    rottenTomatoes: { path: "tv/gurren_lagann", critics: 100, audience: 89 },
  },
  "one-piece": {
    aniList: { id: 21, meanScore: 87 },
    imdb: { id: "tt0388629", value: 9.0, votes: 374644 },
    rottenTomatoes: { path: "tv/one_piece", audience: 92 },
  },
  akira: {
    aniList: { id: 47, meanScore: 79 },
    imdb: { id: "tt0094625", value: 8.0, votes: 234996 },
    rottenTomatoes: { path: "m/akira", critics: 88, audience: 90 },
  },
  bleach: {
    aniList: { id: 269, meanScore: 79 },
    imdb: { id: "tt0434665", value: 8.3, votes: 102518 },
    rottenTomatoes: { path: "tv/bleach", audience: 81 },
  },
  frieren: {
    aniList: { id: 154587, meanScore: 90 },
    imdb: { id: "tt22248376", value: 8.9, votes: 88692 },
    rottenTomatoes: {
      path: "tv/frieren_beyond_journeys_end",
      critics: 100,
      audience: 92,
    },
  },
  "bocchi-the-rock": {
    aniList: { id: 130003, meanScore: 87 },
    imdb: { id: "tt17158756", value: 8.3, votes: 10088 },
    rottenTomatoes: { path: "tv/bocchi_the_rock", audience: 90 },
  },
  "chainsaw-man": {
    aniList: { id: 127230, meanScore: 83 },
    imdb: { id: "tt13616990", value: 8.3, votes: 116538 },
    rottenTomatoes: { path: "tv/chainsaw_man", critics: 97, audience: 91 },
  },
  "chainsaw-man-reze": {
    aniList: { id: 171627, meanScore: 90 },
    imdb: { id: "tt30472557", value: 8.3, votes: 75458 },
    rottenTomatoes: {
      path: "m/chainsaw_man_the_movie_reze_arc",
      critics: 96,
      audience: 98,
    },
  },
  "konosuba-season2-ova": {
    aniList: { id: 97996, meanScore: 78 },
    imdb: { id: "tt7239998", value: 7.6, votes: 687 },
  },
  "code-geass": {
    aniList: { id: 1575, meanScore: 85 },
    imdb: { id: "tt0994314", value: 8.7, votes: 112599 },
    rottenTomatoes: {
      path: "tv/code_geass_lelouch_of_the_rebellion",
      audience: 91,
    },
  },
  "the-apothecary-diaries": {
    aniList: { id: 161645, meanScore: 87 },
    imdb: { id: "tt26743760", value: 8.6, votes: 30755 },
    rottenTomatoes: { path: "tv/the_apothecary_diaries", audience: 96 },
  },
  "5-centimeters-per-second": {
    aniList: { id: 1689, meanScore: 71 },
    imdb: { id: "tt0983213", value: 7.4, votes: 72879 },
    rottenTomatoes: { path: "m/5_centimeters_per_second", audience: 87 },
  },
  another: {
    aniList: { id: 11111, meanScore: 71 },
    imdb: { id: "tt2176165", value: 7.4, votes: 23440 },
  },
  beck: {
    aniList: { id: 57, meanScore: 80 },
    imdb: { id: "tt0434662", value: 8.2, votes: 3196 },
  },
  berserk: {
    aniList: { id: 33, meanScore: 84 },
    imdb: { id: "tt0318871", value: 8.8, votes: 85960 },
  },
  "bungo-stray-dogs": {
    aniList: { id: 21311, meanScore: 77 },
    imdb: { id: "tt5679720", value: 7.8, votes: 14384 },
  },
  "bunny-girl-senpai": {
    aniList: { id: 101291, meanScore: 81 },
    imdb: { id: "tt8993398", value: 8.1, votes: 29452 },
  },
  chuunibyou: {
    aniList: { id: 14741, meanScore: 76 },
    imdb: { id: "tt2321542", value: 7.4, votes: 6927 },
  },
  "clannad-after-story": {
    aniList: { id: 4181, meanScore: 88 },
  },
  dandadan: {
    aniList: { id: 171018, meanScore: 83 },
    imdb: { id: "tt30217403", value: 8.3, votes: 61229 },
    rottenTomatoes: { path: "tv/dan_da_dan", critics: 100, audience: 92 },
  },
  "death-note": {
    aniList: { id: 1535, meanScore: 84 },
    imdb: { id: "tt0877057", value: 8.9, votes: 510199 },
    rottenTomatoes: { path: "tv/death_note", critics: 100, audience: 96 },
  },
  "delicious-in-dungeon": {
    aniList: { id: 153518, meanScore: 85 },
    imdb: { id: "tt21621494", value: 8.1, votes: 15819 },
    rottenTomatoes: {
      path: "tv/delicious_in_dungeon",
      critics: 100,
      audience: 94,
    },
  },
  "devilman-crybaby": {
    aniList: { id: 98460, meanScore: 76 },
    imdb: { id: "tt6660498", value: 7.6, votes: 37911 },
    rottenTomatoes: { path: "tv/devilman_crybaby", critics: 89, audience: 84 },
  },
  "fruits-basket": {
    aniList: { id: 105334, meanScore: 82 },
    imdb: { id: "tt9304350", value: 8.5, votes: 14554 },
    rottenTomatoes: { path: "tv/fruits_basket", audience: 97 },
  },
  "ghost-in-the-shell": {
    aniList: { id: 43, meanScore: 80 },
    imdb: { id: "tt0113568", value: 7.9, votes: 179101 },
    rottenTomatoes: { path: "m/ghost_in_the_shell", critics: 97, audience: 90 },
  },
  "goblin-slayer": {
    aniList: { id: 101165, meanScore: 71 },
    imdb: { id: "tt8690728", value: 7.3, votes: 13960 },
    rottenTomatoes: { path: "tv/goblin_slayer", audience: 75 },
  },
  "grand-blue": {
    aniList: { id: 100922, meanScore: 82 },
    imdb: { id: "tt8086718", value: 7.9, votes: 8121 },
  },
  "hellsing-ultimate": {
    aniList: { id: 777, meanScore: 81 },
    imdb: { id: "tt0495212", value: 8.2, votes: 32113 },
    rottenTomatoes: { path: "tv/hellsing_ultimate", critics: 83, audience: 88 },
  },
  higurashi: {
    aniList: { id: 934, meanScore: 76 },
    imdb: { id: "tt0845738", value: 7.8, votes: 7760 },
  },
  "howls-moving-castle": {
    aniList: { id: 431, meanScore: 85 },
    imdb: { id: "tt0347149", value: 8.2, votes: 527959 },
    rottenTomatoes: {
      path: "m/howls_moving_castle",
      critics: 87,
      audience: 93,
    },
  },
  "kaguya-sama": {
    aniList: { id: 101921, meanScore: 83 },
    imdb: { id: "tt9522300", value: 8.5, votes: 32931 },
    rottenTomatoes: { path: "tv/kaguya_sama_love_is_war", audience: 97 },
  },
  "kamisama-kiss": {
    aniList: { id: 14713, meanScore: 81 },
    imdb: { id: "tt2320220", value: 8.1, votes: 7829 },
  },
  konosuba: {
    aniList: { id: 21202, meanScore: 79 },
    imdb: { id: "tt5370118", value: 7.8, votes: 23386 },
    rottenTomatoes: {
      path: "tv/konosuba_gods_blessing_on_this_wonderful_world",
      audience: 88,
    },
  },
  monster: {
    aniList: { id: 19, meanScore: 88 },
    imdb: { id: "tt0434706", value: 8.8, votes: 78548 },
  },
  "mushoku-tensei": {
    aniList: { id: 108465, meanScore: 81 },
    imdb: { id: "tt13293588", value: 8.2, votes: 68279 },
    rottenTomatoes: {
      path: "tv/mushoku_tensei_jobless_reincarnation",
      audience: 82,
    },
  },
  "my-dress-up-darling": {
    aniList: { id: 132405, meanScore: 80 },
    imdb: { id: "tt15765670", value: 7.9, votes: 30928 },
    rottenTomatoes: { path: "tv/my_dress_up_darling", audience: 83 },
  },
  nana: {
    aniList: { id: 877, meanScore: 85 },
    imdb: { id: "tt0810705", value: 8.5, votes: 10253 },
  },
  "natsume-yuujinchou": {
    aniList: { id: 4081, meanScore: 80 },
    imdb: { id: "tt1352421", value: 8.1, votes: 3406 },
  },
  "one-punch-man": {
    aniList: { id: 21087, meanScore: 82 },
    imdb: { id: "tt4508902", value: 8.6, votes: 233885 },
    rottenTomatoes: { path: "tv/one_punch_man", audience: 61 },
  },
  overlord: {
    aniList: { id: 20832, meanScore: 76 },
    imdb: { id: "tt4869896", value: 7.6, votes: 20784 },
    rottenTomatoes: { path: "tv/overlord", audience: 83 },
  },
  "plastic-memories": {
    aniList: { id: 20872, meanScore: 77 },
    imdb: { id: "tt4603222", value: 7.4, votes: 4779 },
  },
  "psycho-pass": {
    aniList: { id: 13601, meanScore: 81 },
    imdb: { id: "tt2379308", value: 8.1, votes: 26740 },
    rottenTomatoes: { path: "tv/psycho_pass", audience: 80 },
  },
  "re-zero": {
    aniList: { id: 21355, meanScore: 81 },
    imdb: { id: "tt5607616", value: 8.3, votes: 101526 },
    rottenTomatoes: {
      path: "tv/re_zero_starting_life_in_another_world",
      audience: 83,
    },
  },
  "sound-euphonium": {
    aniList: { id: 20912, meanScore: 80 },
    imdb: { id: "tt4384306", value: 8.1, votes: 2415 },
  },
  "spy-x-family": {
    aniList: { id: 140960, meanScore: 83 },
    imdb: { id: "tt13706018", value: 8.2, votes: 67024 },
    rottenTomatoes: { path: "tv/spy_x_family", audience: 93 },
  },
  "tokyo-ghoul": {
    aniList: { id: 20605, meanScore: 76 },
    imdb: { id: "tt3741634", value: 7.7, votes: 87527 },
    rottenTomatoes: { path: "tv/tokyo_ghoul", audience: 66 },
  },
  toradora: {
    aniList: { id: 4224, meanScore: 77 },
    imdb: { id: "tt1279024", value: 7.9, votes: 24497 },
  },
  "violet-evergarden": {
    aniList: { id: 21827, meanScore: 85 },
    imdb: { id: "tt7078180", value: 8.4, votes: 44789 },
  },
  "black-clover-season2": {
    aniList: { id: 195604, meanScore: 88 },
  },
  "k-on-live-house": {
    aniList: { id: 6862, meanScore: 78 },
    imdb: { id: "tt3515966", value: 8.0, votes: 214 },
  },
}

export const getExternalRatings = (
  animeId: string,
): ExternalRatings | undefined => {
  const shikimori = shikimoriRatings[animeId]
  return shikimori ? { shikimori } : ratings[animeId]
}
