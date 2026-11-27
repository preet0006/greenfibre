"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const SLIDES = [
  {
    id: 1,
    image:
      "https://res.cloudinary.com/dsebrpcyz/image/upload/f_auto,q_auto/v1794983272/Green_Fibre_Eco_Gift_Arrangement_ba4ycx.webp",
    alt: "Green Fibre Sustainable Eco-Friendly Tableware & Essentials Collection",
  },
  {
    id: 2,
    image:
      "https://res.cloudinary.com/dsebrpcyz/image/upload/f_auto,q_auto/v1794983284/Premium_Kraft_Paper_Gift_Set_prfuxv.webp",
    alt: "Green Fibre Premium Kraft Paper Sustainable Gift Hamper Set",
  },
  {
    id: 3,
    image:
      "https://res.cloudinary.com/dsebrpcyz/image/upload/f_auto,q_auto/v1794983323/ChatGPT_Image_Nov_18_2026_11_58_29_AM_osvc3s.webp",
    alt: "Green Fibre BioDur Eco Planters & Home Living Essentials",
  },
  {
    id: 4,
    image:
      "https://res.cloudinary.com/dsebrpcyz/image/upload/f_auto,q_auto/v1794983355/ChatGPT_Image_Nov_18_2026_11_59_04_AM_l2ofdm.webp",
    alt: "Green Fibre Upcycled Rice Husk Tableware, Bowls & Bottles",
  },
];

export default function MobileHeroSlider() {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative w-full">
      {/* Full-Width Responsive Image Banner Slider */}
      <div className="relative w-full h-[clamp(400px,56svh,540px)] min-h-[400px] max-h-[540px] overflow-hidden bg-gray-900 shadow-sm">
        <Swiper
          modules={[Autoplay]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex);
          }}
          slidesPerView={1}
          spaceBetween={0}
          loop={true}
          speed={850}
          autoplay={{
            delay: 3800,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          grabCursor={true}
          threshold={6}
          className="w-full h-full mobile-hero-swiper"
        >
          {SLIDES.map((slide) => (
            <SwiperSlide
              key={slide.id}
              className="relative w-full h-full select-none"
            >
              <Link
                href="/shop"
                draggable={false}
                className="relative block w-full h-full cursor-pointer select-none focus:outline-hidden"
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority
                  loading="eager"
                  draggable={false}
                  className="object-cover object-center w-full h-full select-none"
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Editorial Headline & Copy Overlay (non-blocking for swipe) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-4 sm:px-6 pt-24 pb-4 text-left">
          <p
            className="text-[34px] min-[390px]:text-[38px] font-bold tracking-tight text-white leading-[1.08] drop-shadow-sm"
            style={{
              fontFamily: "var(--font-cormorant, 'Cormorant Garamond', serif)",
            }}
          >
            From Crop Stubble to{" "}
            <span className="text-emerald-300 block">Sustainable Luxury</span>
          </p>
          <p className="mt-2 text-[15px] leading-relaxed font-normal text-white/95 max-w-[34ch] drop-shadow-xs">
            Eco-luxury essentials crafted from crop residue — turning
            agricultural waste into durable homeware.
          </p>

          {/* Crisp Pagination Indicator ABOVE Scrim */}
          <div
            className="pointer-events-auto mt-3 inline-flex items-center gap-1.5"
            role="tablist"
            aria-label="Hero slides"
          >
            {SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Show slide ${idx + 1}`}
                  aria-selected={isActive}
                  onClick={() => swiperRef.current?.slideToLoop(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-6 bg-emerald-300"
                      : "w-1.5 bg-white/55 hover:bg-white/80"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Scoped CSS for Butter-Smooth Swiper Gliding */}
      <style jsx global>{`
        .mobile-hero-swiper,
        .mobile-hero-swiper .swiper-wrapper,
        .mobile-hero-swiper .swiper-slide {
          height: 100%;
        }
        .mobile-hero-swiper .swiper-wrapper {
          transition-timing-function: cubic-bezier(0.25, 1, 0.5, 1) !important;
        }
      `}</style>
    </div>
  );
}
