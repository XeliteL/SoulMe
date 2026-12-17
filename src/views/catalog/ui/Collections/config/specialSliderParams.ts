import type { SwiperOptions } from "swiper/types"

export const specialSliderParams = {
  slidesPerView: 4,
  slidesPerGroup: 4,
  spaceBetween: 20,
  breakpoints: {
    0: {
      slidesPerView: 2,
      slidesPerGroup: 1,
      spaceBetween: 8,
    },
    650: {
      slidesPerView: 3,
      slidesPerGroup: 3,
      spaceBetween: 16,
    },
    1200: {
      slidesPerView: 4,
      slidesPerGroup: 4,
      spaceBetween: 20,
    },
    1441: {
      slidesPerView: 4,
      slidesPerGroup: 4,
      spaceBetween: 20,
    },
    2000: {
      slidesPerView: 5,
      slidesPerGroup: 5,
      spaceBetween: 20,
    },
  },
} satisfies SwiperOptions
