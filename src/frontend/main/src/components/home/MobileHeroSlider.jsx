"use client";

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
  return (
    <div className="relative w-full">
      {/* Full-Width Responsive Image Banner Slider */}
      <div className="relative w-full h-[clamp(380px,53svh,540px)] min-h-[380px] max-h-[540px] overflow-hidden bg-white shadow-sm">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={1}
          spaceBetween={0}
          loop={true}
          speed={1000}
          autoplay={{
            delay: 3800,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          grabCursor={true}
          className="w-full h-full mobile-hero-swiper"
        >
          {SLIDES.map((slide, idx) => (
            <SwiperSlide key={slide.id} className="relative w-full h-full select-none">
              <Link
                href="/shop"
                className="relative block w-full h-full cursor-pointer focus:outline-hidden"
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={idx < 2}
                  loading={idx < 2 ? "eager" : "lazy"}
                  className="object-cover object-center w-full h-full"
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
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
