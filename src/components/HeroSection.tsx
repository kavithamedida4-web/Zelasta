"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface HeroSlide {
  id: string;
  titleTop: string;
  titleHighlight: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  desktopImage: string;
  mobileImage: string;
  alt: string;
}

const slides: HeroSlide[] = [
  {
    id: "skin",
    titleTop: "Expert Care.",
    titleHighlight: "Confident You.",
    subtitle:
      "Personalized skin & hair care for women & men by experienced MD dermatologists.",
    ctaLabel: "BOOK CONSULTATION",
    ctaHref: "#book",
    desktopImage: "/images/veloura-facial-hero.jpg",
    mobileImage: "/images/zelasta-hero-mobile.jpg",
    alt: "Close-up of a gentle HydraFacial dermatology treatment at Zelasta Skin and Hair Clinic",
  },
  {
    id: "hair",
    titleTop: "Healthy Roots.",
    titleHighlight: "Fuller Hair.",
    subtitle:
      "Hair Transplantation, Laser Hair Removal, Exosomes, GFC, PRP & QR678 by our dermatology specialists.",
    ctaLabel: "EXPLORE HAIR CARE",
    ctaHref: "/treatments/hair-transplantation",
    desktopImage: "/images/zelasta-hair-hero-desktop.jpg",
    mobileImage: "/images/zelasta-hair-hero-mobile.jpg",
    alt: "Dermatologist performing precision hair restoration and scalp therapy at Zelasta Skin and Hair Clinic",
  },
  {
    id: "laser",
    titleTop: "Clearer Tone.",
    titleHighlight: "Lasting Radiance.",
    subtitle:
      "Pico Laser, Carbon Laser, Laser Toning & Melasma care tailored for Indian skin by our laser dermatologists.",
    ctaLabel: "EXPLORE LASER CARE",
    ctaHref: "/treatments/pico-laser",
    desktopImage: "/images/zelasta-laser-hero-desktop.jpg",
    mobileImage: "/images/zelasta-laser-hero-mobile.jpg",
    alt: "Patient receiving gentle Pico and Carbon laser toning treatment at Zelasta Skin and Hair Clinic",
  },
  {
    id: "lifting",
    titleTop: "Timeless Lift.",
    titleHighlight: "Natural Glow.",
    subtitle:
      "Anti-Wrinkle, Dermal Fillers, Profhilo, Skin Boosters & Tightening protocols for effortless confidence.",
    ctaLabel: "EXPLORE SKIN LIFT",
    ctaHref: "/treatments/anti-wrinkle-treatment",
    desktopImage: "/images/zelasta-lifting-hero-desktop.jpg",
    mobileImage: "/images/zelasta-lifting-hero-mobile.jpg",
    alt: "Dermatologist applying collagen skin booster serum at Zelasta Skin and Hair Clinic",
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = slides[activeIndex];

  return (
    <section className="relative w-full min-h-[calc(100svh-73px)] md:min-h-[580px] lg:min-h-[640px] bg-[#FAF3F2] overflow-hidden flex items-center">
      {/* Background Slides (Crossfade) */}
      {slides.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ease-in-out ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Mobile Dedicated Vertical/Portrait Image */}
            <div className="md:hidden absolute inset-0">
              <Image
                src={slide.mobileImage}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="object-cover object-[72%_center]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-[66%] bg-gradient-to-r from-[#FAF3F2]/92 via-[#FAF3F2]/65 to-transparent"
              />
            </div>

            {/* Desktop Full-Bleed Image */}
            <div className="hidden md:block absolute inset-0">
              <Image
                src={slide.desktopImage}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="object-cover object-[68%_center]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-[56%] lg:w-[50%] bg-gradient-to-r from-[#FAF3F2]/94 via-[#FAF3F2]/72 to-transparent"
              />
            </div>
          </div>
        );
      })}

      {/* Left-Aligned Hero Content */}
      <div className="relative z-20 max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-16 pt-12 pb-20 sm:py-20">
        <div className="max-w-[58%] sm:max-w-[500px]">
          <h1 className="font-serif text-[30px] sm:text-[48px] lg:text-[58px] leading-[1.08] tracking-[-0.015em] text-[#3B182B] font-semibold">
            {currentSlide.titleTop}
            <span className="block text-[#B5822A] mt-1 font-medium">
              {currentSlide.titleHighlight}
            </span>
          </h1>

          <p className="mt-3 sm:mt-4 text-[12px] sm:text-[14.5px] leading-[1.55] sm:leading-[1.6] text-[#2A1420] font-medium">
            {currentSlide.subtitle}
          </p>

          <div className="mt-5 sm:mt-7">
            <Link
              href={currentSlide.ctaHref}
              className="inline-flex items-center justify-center bg-[#5B2340] hover:bg-[#491b33] border border-[#D4A446]/65 text-white text-[10px] sm:text-[11px] tracking-[0.12em] uppercase font-semibold px-5 sm:px-7 py-3 sm:py-3.5 rounded-full shadow-[0_8px_22px_rgba(91,35,64,0.22)] transition-all whitespace-nowrap"
            >
              {currentSlide.ctaLabel}
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive Slide Indicator Dots (Mobile & Desktop) */}
      <div className="absolute bottom-7 md:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              aria-label={`Show ${slide.id} hero slide`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                isActive
                  ? "w-6 bg-[#C8963E]"
                  : "w-2.5 bg-[#5B2340]/30 hover:bg-[#C8963E]/60"
              }`}
            />
          );
        })}
      </div>

      {/* Soft White Curved Wave Transition at Bottom (Mobile) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="md:hidden absolute bottom-0 left-0 right-0 w-full h-6 z-20 text-white"
        fill="currentColor"
      >
        <path d="M0,48 L0,24 Q360,0 720,20 T1440,16 L1440,48 Z" />
      </svg>
    </section>
  );
}
