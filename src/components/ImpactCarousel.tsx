import { useRef } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay } from "swiper/modules"
import type { Swiper as SwiperType } from "swiper"

import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

import { ArrowRight } from "./icons"

type ImpactSlide = {
  src: string
  alt: string
}

export function ImpactCarousel({ slides }: { slides: ImpactSlide[] }) {
  const swiperRef = useRef<SwiperType | null>(null)

  if (!slides.length) return null

  return (
    <div className="impact-carousel">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        pagination={{ clickable: true }}
        autoplay={slides.length > 1 ? {
          delay: 4000,
          disableOnInteraction: false,
        } : false}
        loop={slides.length > 1}
        speed={350}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.src}>
            <img src={slide.src} alt={slide.alt} draggable={false} />
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        className="impact-carousel-arrow previous"
        type="button"
        aria-label="Previous photo"
        onClick={() => swiperRef.current?.slidePrev()}
      >
        <ArrowRight />
      </button>

      <button
        className="impact-carousel-arrow next"
        type="button"
        aria-label="Next photo"
        onClick={() => swiperRef.current?.slideNext()}
      >
        <ArrowRight />
      </button>
    </div>
  )
}