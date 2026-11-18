"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Sparkles } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

const SLIDES = [
  {
    id: 1,
    image:
      "https://res.cloudinary.com/dsebrpcyz/image/upload/v1794983272/Green_Fibre_Eco_Gift_Arrangement_ba4ycx.webp",
    alt: "Green Fibre Sustainable Eco-Friendly Tableware & Essentials Collection",
    badge: "Eco Luxury Collection",
  },
  {
    id: 2,
    image:
      "https://res.cloudinary.com/dsebrpcyz/image/upload/v1794983284/Premium_Kraft_Paper_Gift_Set_prfuxv.webp",
    alt: "Green Fibre Premium Kraft Paper Sustainable Gift Hamper Set",
    badge: "Curated Gift Hampers",
  },
  {
    id: 3,
    image:
      "https://res.cloudinary.com/dsebrpcyz/image/upload/v1794983323/ChatGPT_Image_Nov_18_2026_11_58_29_AM_osvc3s.webp",
    alt: "Green Fibre BioDur Eco Planters & Home Living Essentials",
    badge: "BioDur Eco Planters",
  },
  {
    id: 4,
    image:
      "https://res.cloudinary.com/dsebrpcyz/image/upload/v1794983355/ChatGPT_Image_Nov_18_2026_11_59_04_AM_l2ofdm.webp",
    alt: "Green Fibre Upcycled Rice Husk Tableware, Bowls & Bottles",
    badge: "100% Crop Waste Upcycled",
  },
];

export default function MobileHeroSlider() {
  return (
    <div className="relative w-full">
      {/* 16:9 Banner Slider Card */}
      <div className="relative w-full aspect-[16/9.5] xs:aspect-[16/9] rounded-2xl overflow-hidden bg-white shadow-md border border-green-100/90">
        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          spaceBetween={0}
          loop={true}
          speed={1000}
          autoplay={{
            delay: 3800,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          pagination={{
            clickable: true,
            el: ".mobile-hero-pagination",
            bulletClass: "mobile-hero-bullet",
            bulletActiveClass: "mobile-hero-bullet-active",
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
                  className="object-cover w-full h-full"
                  sizes="(max-width: 768px) 100vw, 600px"
                />

                {/* Subtle bottom vignette gradient for pagination contrast */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />

                {/* Floating Category Badge (Top-Left) */}
                <div className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-2.5 py-1 text-[10px] font-semibold text-green-800 shadow-2xs border border-white/70">
                  <Sparkles className="h-3 w-3 text-green-600 shrink-0" />
                  <span className="tracking-wide uppercase">{slide.badge}</span>
                </div>

                {/* Slide Counter (Top-Right) */}
                <div className="absolute top-2.5 right-2.5 z-10 inline-flex items-center rounded-full bg-black/40 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-medium text-white/95 tracking-wider border border-white/20">
                  <span>{idx + 1}</span>
                  <span className="mx-0.5 text-white/60">/</span>
                  <span>{SLIDES.length}</span>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Centered Pill Pagination (at bottom of slider) */}
        <div className="pointer-events-none absolute bottom-2.5 inset-x-0 z-20 flex items-center justify-center">
          <div className="pointer-events-auto mobile-hero-pagination-wrapper">
            <div className="mobile-hero-pagination" />
          </div>
        </div>
      </div>

      {/* Scoped CSS for Butter-Smooth Swiper Gliding & Centered Bullet Pill */}
      <style jsx global>{`
        .mobile-hero-swiper .swiper-wrapper {
          transition-timing-function: cubic-bezier(0.25, 1, 0.5, 1) !important;
        }
        .mobile-hero-pagination-wrapper {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          padding: 4px 10px;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.25);
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
        }
        .mobile-hero-pagination {
          position: static !important;
          width: auto !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 6px !important;
          margin: 0 !important;
          transform: none !important;
          left: auto !important;
          bottom: auto !important;
        }
        .mobile-hero-bullet {
          display: inline-block !important;
          width: 6px !important;
          height: 6px !important;
          border-radius: 9999px !important;
          background-color: rgba(255, 255, 255, 0.5) !important;
          opacity: 1 !important;
          margin: 0 !important;
          transition: all 0.35s cubic-bezier(0.25, 1, 0.5, 1) !important;
          cursor: pointer;
        }
        .mobile-hero-bullet-active {
          width: 20px !important;
          background-color: #22c55e !important;
          border-radius: 9999px !important;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25) !important;
        }
      `}</style>
    </div>
  );
}

