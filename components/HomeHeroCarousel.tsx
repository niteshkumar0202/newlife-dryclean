"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    desktopImage: "/home-carousel/slide-1-premium-care.webp",
    mobileImage: "/home-carousel/slide-1-premium-care-mobile.webp",
    alt: "Premium garment care in Ranchi by NewLife Dryclean",
  },
];

export default function HomeHeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const previousSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      className="relative overflow-hidden bg-[#F7F2E8]"
      aria-label="NewLife Dryclean promotions"
    >
      <div className="relative mx-auto w-full max-w-7xl">
        {/* MOBILE */}
        <div className="relative w-full sm:hidden">
          <Image
            src={slides[current].mobileImage}
            alt={slides[current].alt}
            width={1080}
            height={1920}
            priority={current === 0}
            sizes="100vw"
            className="h-auto w-full"
          />
        </div>

        {/* TABLET + DESKTOP */}
        <div className="relative hidden w-full sm:block">
          <Image
            src={slides[current].desktopImage}
            alt={slides[current].alt}
            width={1664}
            height={936}
            priority={current === 0}
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="h-auto w-full"
          />
        </div>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#173F35] shadow-md backdrop-blur transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#16835F] sm:left-5"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#173F35] shadow-md backdrop-blur transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#16835F] sm:right-5"
            >
              <ChevronRight size={22} />
            </button>

            <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrent(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={current === index ? "true" : undefined}
                  className={`h-2.5 rounded-full shadow-sm transition-all ${
                    current === index
                      ? "w-7 bg-[#16835F]"
                      : "w-2.5 bg-white/90"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}