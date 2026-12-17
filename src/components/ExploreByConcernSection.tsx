"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface ConcernItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Face Clinic" | "Hair Clinic" | "Hair & Skin";
  side: "left" | "right";
  pinX: number; // % across the 980px stage
  pinY: number; // % down the 540px stage
  detail: string;
}

const concerns: ConcernItem[] = [
  {
    id: "forehead-lines",
    title: "Forehead lines",
    subtitle: "Anti-wrinkle & medi-facials",
    category: "Face Clinic",
    side: "left",
    pinX: 50,
    pinY: 32,
    detail:
      "Targeted neuromodulators and collagen-boosting medi-facials smooth expression lines while keeping your natural movement.",
  },
  {
    id: "dark-circles",
    title: "Dark circles",
    subtitle: "Under-eye brightening",
    category: "Face Clinic",
    side: "left",
    pinX: 46,
    pinY: 47,
    detail:
      "Gentle under-eye laser toning, peptide infusions, and hydration boosters brighten tired hollows and uneven tone.",
  },
  {
    id: "pigmentation",
    title: "Pigmentation",
    subtitle: "Carbon laser & chemical peels",
    category: "Face Clinic",
    side: "left",
    pinX: 43,
    pinY: 57,
    detail:
      "Carbon Laser and customized chemical peels target pigmentation, sun spots, and uneven skin tone.",
  },
  {
    id: "jawline",
    title: "Jawline & double chin",
    subtitle: "HIFU, Thread Lift & reduction",
    category: "Face Clinic",
    side: "left",
    pinX: 49,
    pinY: 71,
    detail:
      "Non-surgical HIFU, Thread Lift, and Double Chin Reduction contour and tighten the lower face.",
  },
  {
    id: "skin-quality",
    title: "Neck & skin quality",
    subtitle: "Laser hair removal & skin boosters",
    category: "Hair & Skin",
    side: "left",
    pinX: 44,
    pinY: 83,
    detail:
      "Laser hair reduction, deep-hydrating skin boosters, and HydraFacial MD smooth unwanted hair, restore elasticity, and give a luminous glow.",
  },
  {
    id: "hair-thinning",
    title: "Hair thinning",
    subtitle: "GFC, Exosomes & QR678",
    category: "Hair Clinic",
    side: "right",
    pinX: 55,
    pinY: 20,
    detail:
      "Personalized GFC, Exosomes, QR678, PRP, Hair Fillers, and FUE Hair Transplantation protocols strengthen roots and restore fuller, natural density.",
  },
  {
    id: "acne-scars",
    title: "Acne & scars",
    subtitle: "Fractional CO2 & peels",
    category: "Face Clinic",
    side: "right",
    pinX: 58,
    pinY: 56,
    detail:
      "Fractional CO2 Laser, medical chemical peels, and targeted scar protocols resurface acne marks safely.",
  },
  {
    id: "lips-care",
    title: "Glow & hydration",
    subtitle: "HydraFacial & IV Gluta Drip",
    category: "Face Clinic",
    side: "right",
    pinX: 52,
    pinY: 63,
    detail:
      "Signature HydraFacial, IV Gluta Drip, and Carbon Laser treatments restore luminous clarity and hydration.",
  },
];

const defaultCombinationSummary = {
  category: "Zelasta Clinic",
  title: "Complete Skin & Hair Care",
  detail:
    "Comprehensive dermatology care combining HydraFacial, Pico & Carbon Laser, Pigmentation, and Acne Scar protocols with GFC, Exosomes, QR678, PRP, and Hair Transplantation.",
};

export default function ExploreByConcernSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeConcern =
    concerns.find((item) => item.id === activeId) ?? defaultCombinationSummary;

  return (
    <section
      id="concerns"
      className="relative w-full bg-white py-16 sm:py-20 overflow-hidden"
    >
      {/* Subtle decorative dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-14 left-[14%] w-1.5 h-1.5 rounded-full bg-[#C89AA3]/50" />
        <div className="absolute top-20 left-[17%] w-1 h-1 rounded-full bg-[#5B2340]/35" />
        <div className="absolute top-28 right-[15%] w-2 h-2 rounded-full bg-[#E8DCDD]" />
        <div className="absolute top-40 left-[32%] w-1.5 h-1.5 rounded-full bg-[#C89AA3]/45" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto mb-12 sm:mb-14">
          <h2 className="font-serif text-[34px] sm:text-[44px] leading-[1.15] text-[#3B182B] font-normal">
            Explore by <span className="text-[#B5822A]">concern</span>
          </h2>

          {/* Delicate Botanical Divider */}
          <div className="my-3.5 flex items-center justify-center gap-3 text-[#C89AA3]">
            <span className="w-12 h-[1px] bg-[#E2CCA5]" />
            <svg
              className="w-4 h-4 text-[#B5822A]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
            <span className="w-12 h-[1px] bg-[#DEC6CA]" />
          </div>

          <p className="text-[13px] sm:text-[14px] text-[#6A5760]">
            Choose what you would like to improve and see how our doctors treat
            it.
          </p>
        </div>

        {/* Interactive Anatomy Stage (Same on Mobile & Desktop) */}
        <div className="relative max-w-[980px] h-[360px] sm:h-[440px] lg:h-[540px] mx-auto">
          {/* Centered Arched Portrait */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[230px] sm:w-[300px] lg:w-[410px] h-[350px] sm:h-[430px] lg:h-[530px] rounded-t-[130px] sm:rounded-t-[170px] lg:rounded-t-[210px] overflow-hidden bg-[#FAF3F2] shadow-[0_14px_40px_rgba(51,26,40,0.08)] border border-[#E8DCDD]/70">
            <Image
              src="/images/explore-concern-portrait.jpg"
              alt="Zelasta Skin and Hair Clinic concern guide portrait"
              fill
              sizes="(max-width: 640px) 240px, (max-width: 1024px) 310px, 420px"
              className="object-cover object-top"
            />
          </div>

          {/* Leader Lines, Pins, and Labels */}
          {concerns.map((item) => {
            const isActive = item.id === activeId;
            const isLeft = item.side === "left";

            return (
              <div key={item.id}>
                {/* Horizontal Leader Line */}
                <div
                  aria-hidden="true"
                  className={`absolute h-[1px] transition-colors duration-200 ${isActive ? "bg-[#5B2340]" : "bg-[#D5B8BE]"
                    }`}
                  style={{
                    top: `${item.pinY}%`,
                    left: isLeft ? "22%" : `${item.pinX}%`,
                    right: isLeft ? `${100 - item.pinX}%` : "22%",
                  }}
                />

                {/* Interactive Pin on Portrait */}
                <button
                  type="button"
                  aria-label={`Select ${item.title}`}
                  onClick={() =>
                    setActiveId((prev) => (prev === item.id ? null : item.id))
                  }
                  style={{
                    top: `${item.pinY}%`,
                    left: `${item.pinX}%`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4 rounded-full border-2 border-white shadow-md transition-transform duration-200 cursor-pointer ${isActive
                    ? "bg-[#5B2340] scale-125 ring-4 ring-[#D4A446]/40 border-[#F5C45E]"
                    : "bg-[#9E6B78] hover:bg-[#5B2340] hover:scale-110"
                    }`}
                />

                {/* Label Block */}
                <button
                  type="button"
                  onClick={() =>
                    setActiveId((prev) => (prev === item.id ? null : item.id))
                  }
                  style={{ top: `${item.pinY}%` }}
                  className={`absolute -translate-y-1/2 w-[21%] sm:w-[23%] cursor-pointer transition-opacity ${isLeft
                    ? "left-0 text-right pr-1 sm:pr-2"
                    : "right-0 text-left pl-1 sm:pl-2"
                    }`}
                >
                  <span
                    className={`block font-serif text-[11px] sm:text-[15px] lg:text-[19px] leading-tight transition-colors ${isActive
                      ? "text-[#5B2340] font-medium"
                      : "text-[#331A28] hover:text-[#5B2340]"
                      }`}
                  >
                    {item.title}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Selected Concern Treatment Summary Bar */}
        <div className="mt-10 max-w-[820px] mx-auto rounded-2xl bg-[#FAF3F2] border border-[#E5D3B8] px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-[#5B2340] text-white text-[10px] tracking-[0.1em] uppercase font-semibold">
                {activeConcern.category}
              </span>
              <h3 className="font-serif text-[20px] text-[#331A28]">
                {activeConcern.title}
              </h3>
            </div>
            <p className="text-[13px] text-[#5C4A53] leading-relaxed">
              {activeConcern.detail}
            </p>
          </div>

          <Link
            href="#book"
            className="shrink-0 inline-flex items-center gap-2 bg-[#5B2340] hover:bg-[#491b33] border border-[#D4A446]/55 text-white text-[11px] tracking-[0.12em] uppercase font-semibold px-5 py-2.5 rounded-full transition-colors"
          >
            <span>Consult Doctor</span>
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
