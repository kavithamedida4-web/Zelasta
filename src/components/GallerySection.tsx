"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "hair-transplant",
    title: "Hair Transplantation",
    subtitle: "Natural FUE Restoration",
    image: "/images/service-hair-transplant-men.jpg",
  },
  {
    id: "medi-facial",
    title: "Hydra & Medi Facials",
    subtitle: "Glass-Skin Hydration",
    image: "/images/service-medi-facial-women.jpg",
  },
  {
    id: "laser-toning",
    title: "Laser Toning",
    subtitle: "Pigmentation & Clarity",
    image: "/images/service-laser-men.jpg",
  },
  {
    id: "gfc-scalp",
    title: "GFC & Exosomes",
    subtitle: "Scalp Density Care",
    image: "/images/service-hair-gfc-men.jpg",
  },
  {
    id: "acne-mnrf",
    title: "Acne & Scar MNRF",
    subtitle: "Smooth Skin Texture",
    image: "/images/service-acne-mnrf-men.jpg",
  },
  {
    id: "peels-melasma",
    title: "Brightening Peels",
    subtitle: "Melasma & Glow Care",
    image: "/images/service-peels-melasma.jpg",
  },
  {
    id: "iv-glow",
    title: "IV Glow Lounge",
    subtitle: "Antioxidant Wellness",
    image: "/images/service-iv-drip-glow.jpg",
  },
];

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [isPaused, setIsPaused] = useState(false);

  const total = galleryItems.length;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 1000);
    return () => clearInterval(timer);
  }, [isPaused, total]);

  // Build 5 visible slots centered on activeIndex: [-2, -1, 0, +1, +2]
  const visibleSlots = [-2, -1, 0, 1, 2].map((offset) => {
    const idx = (activeIndex + offset + total) % total;
    return {
      offset,
      idx,
      item: galleryItems[idx],
    };
  });

  return (
    <section
      id="gallery"
      className="w-full bg-white py-16 sm:py-20 border-t border-[#E8DCDD] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchEnd={() => setIsPaused(false)}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#EFE1E4] text-[#5B2340] text-[10.5px] tracking-[0.16em] uppercase font-semibold mb-4">
            CLINIC GALLERY
          </span>
          <h2 className="font-serif text-[34px] sm:text-[44px] leading-[1.15] text-[#331A28] font-normal">
            Inside <span className="text-[#5B2340]">Zelasta</span>
          </h2>
          <p className="mt-3 text-[13.5px] sm:text-[14px] text-[#6A5760] leading-relaxed">
            A glimpse into our doctor-led Skin, Hair &amp; Laser care suites for
            women and men in Tolichowki, Hyderabad.
          </p>
        </div>

        {/* 5-Card Spotlight Strip: Side cards B&W -> Center card Full Color */}
        <div className="flex items-center justify-center gap-3 sm:gap-5 lg:gap-6">
          {visibleSlots.map(({ offset, idx, item }) => {
            const isCenter = offset === 0;
            const isOuter = Math.abs(offset) === 2;

            return (
              <button
                key={`${item.id}-${offset}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-col items-center text-center transition-all duration-500 cursor-pointer focus:outline-none ${
                  isOuter ? "hidden md:flex" : "flex"
                } ${
                  isCenter
                    ? "w-[220px] sm:w-[270px] lg:w-[300px] z-20"
                    : "w-[115px] sm:w-[190px] lg:w-[215px] z-10 opacity-80 hover:opacity-100"
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden rounded-[26px] sm:rounded-[32px] border transition-all duration-500 ${
                    isCenter
                      ? "h-[270px] sm:h-[340px] lg:h-[370px] border-[#5B2340]/30 shadow-[0_22px_48px_rgba(51,26,40,0.18)]"
                      : "h-[200px] sm:h-[260px] lg:h-[285px] border-[#E8DCDD] shadow-sm"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes={isCenter ? "320px" : "220px"}
                    className={`object-cover object-top transition-all duration-500 ${
                      isCenter
                        ? "grayscale-0 scale-100"
                        : "grayscale group-hover:grayscale-0 group-hover:scale-105"
                    }`}
                  />
                </div>

                <div className="mt-3.5 px-1">
                  <p
                    className={`font-serif transition-colors ${
                      isCenter
                        ? "text-[18px] sm:text-[20px] text-[#331A28] font-medium"
                        : "text-[13px] sm:text-[15px] text-[#6A5760]"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p
                    className={`text-[11px] sm:text-[12px] mt-0.5 transition-opacity ${
                      isCenter
                        ? "text-[#5B2340] opacity-100"
                        : "text-[#7A636E] opacity-75"
                    }`}
                  >
                    {item.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
