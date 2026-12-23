"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const SLIDES = [
  {
    id: 0,
    image: "/about-2.png",
    alt: "Indian Farmer Holding Harvested Crop — Green Fibre Bio-Composite Origin",
    objectPosition: "object-top",
  },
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
      {/* Tall Full-Width Image Banner Slider (object-cover, text centered on top) */}
      <div className="relative w-full h-[clamp(420px,56svh,540px)] min-h-[420px] max-h-[540px] overflow-hidden bg-white shadow-sm">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={1}
          spaceBetween={0}
          loop={true}
          speed={808}
          autoplay={{
            delay: 3610,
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
                  className={`object-cover ${slide.objectPosition || "object-center"} w-full h-full select-none`}
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Middle Left-Aligned Editorial Overlay (subtle mist, non-blocking for swipe) */}
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-center items-start bg-gradient-to-r from-white/55 via-white/38 via-58% to-transparent px-5 sm:px-8 text-left">
          <p
            className="text-[32px] min-[390px]:text-[36px] font-bold tracking-tight text-gray-700 leading-[1.08] [text-shadow:0_0_12px_rgba(255,255,255,0.95),0_1px_3px_rgba(255,255,255,0.9)]"
            style={{
              fontFamily: "var(--font-cormorant, 'Cormorant Garamond', serif)",
            }}
          >
            From Crop Stubble to{" "}
            <span className="text-green-600 block">Sustainable Luxury</span>
          </p>
          <p className="mt-2.5 text-sm min-[390px]:text-[15px] leading-relaxed font-medium text-gray-600 max-w-[30ch] [text-shadow:0_0_10px_rgba(255,255,255,1),0_1px_3px_rgba(255,255,255,0.95)]">
            Eco-luxury essentials crafted from crop residue — turning
            agricultural waste into durable homeware.
          </p>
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
