import type { SwiperOptions } from "swiper/types"

export type SliderVariant = "default" | "banner" | "characters"

const shared = {
  mousewheel: { forceToAxis: true },
  watchSlidesProgress: true,
  a11y: {
    enabled: true,
    scrollOnFocus: true,
  },
}

export const sliderParamsByVariant = {
  default: {
    ...shared,
    breakpoints: {
      0: {
        slidesPerView: 2,
        slidesPerGroup: 1,
        spaceBetween: 8,
      },
      650: {
        slidesPerView: 3,
        slidesPerGroup: 3,
        spaceBetween: 8,
      },
      900: {
        slidesPerView: 4,
        slidesPerGroup: 4,
        spaceBetween: 12,
      },
      1025: {
        slidesPerView: 4,
        slidesPerGroup: 4,
        spaceBetween: 16,
      },
      1200: {
        slidesPerView: 5,
        slidesPerGroup: 5,
        spaceBetween: 16,
      },
      1441: {
        slidesPerView: 5,
        slidesPerGroup: 5,
        spaceBetween: 20,
      },
      2000: {
        slidesPerView: 6,
        slidesPerGroup: 6,
        spaceBetween: 20,
      },
    },
  },
  banner: {
    ...shared,
    breakpoints: {
      0: {
        slidesPerView: 1,
        slidesPerGroup: 1,
        spaceBetween: 10,
      },
      481: {
        slidesPerView: 1,
        slidesPerGroup: 1,
        spaceBetween: 10,
      },
      768: {
        slidesPerView: 1,
        slidesPerGroup: 1,
        spaceBetween: 20,
      },
      1025: {
        slidesPerView: 1,
        slidesPerGroup: 1,
        spaceBetween: 20,
      },
      1200: {
        slidesPerView: 1,
        slidesPerGroup: 1,
        spaceBetween: 20,
      },
      1441: {
        slidesPerView: 1,
        slidesPerGroup: 1,
        spaceBetween: 30,
      },
    },
    autoplay: {
      delay: 15000,
      disableOnInteraction: true,
      pauseOnMouseEnter: true,
    },
  },
  characters: {
    ...shared,
    breakpointsBase: "container",
    breakpoints: {
      0: { slidesPerView: 3, spaceBetween: 10 },
      360: { slidesPerView: 4, spaceBetween: 10 },
      480: { slidesPerView: 5, spaceBetween: 12 },
      600: { slidesPerView: 6, spaceBetween: 12 },
      740: { slidesPerView: 7, spaceBetween: 14 },
      880: { slidesPerView: 8, spaceBetween: 16 },
      1020: { slidesPerView: 9, spaceBetween: 18 },
    },
  },
} satisfies Record<SliderVariant, SwiperOptions>

export const defaultSliderParams = sliderParamsByVariant.default
