"use client";

import { useState } from "react";
import Image from "next/image";
import ReviewsSection from "@/components/ReviewsSection";
import CredentialsSection from "@/components/CredentialsSection";
import { getTreatmentBenefits, type Treatment } from "@/data/treatments";

const sectionTabs = [
  { id: "overview", label: "Overview" },
  { id: "benefits", label: "Benefits" },
  { id: "suitability", label: "Is it for you?" },
  { id: "safety", label: "Safety" },
  { id: "reviews", label: "Testimonials" },
  { id: "faqs", label: "FAQ's" },
];

export default function TreatmentDetailBody({
  treatment,
}: {
  treatment: Treatment;
}) {
  const [activeTab, setActiveTab] = useState("overview");
  const [openFaq, setOpenFaq] = useState<number>(0);
  const discountLabel = treatment.category === "Hair" ? "20% OFF" : "30% OFF";

  const benefits = getTreatmentBenefits(treatment);

  const faqs = [
    {
      q: `Does ${treatment.name} hurt?`,
      a: `Most clients find ${treatment.name} very comfortable (${treatment.comfort}). Dr. M.M.A. Siddiqui and our medical team calibrate settings to your comfort level and apply topical numbing whenever needed.`,
    },
    {
      q: `How long does a ${treatment.name} session take?`,
      a: `A typical visit takes ${treatment.sessionTime}, making it easy to fit into your day with ${treatment.downtime.toLowerCase()} downtime.`,
    },
    {
      q: `How many sessions of ${treatment.name} will I need?`,
      a: `Session counts depend on your skin or hair baseline. During your consultation (free every Tuesday), Dr. Siddiqui maps out a personalized plan with clear expectations.`,
    },
    {
      q: `Is ${treatment.name} safe for Indian skin and hair types?`,
      a: `Yes. All protocols at Zelasta Skin and Hair Clinic are specifically tailored for Indian skin tones and hair textures using medical-grade, dermatologist-approved technology.`,
    },
    {
      q: `Can I combine ${treatment.name} with other treatments?`,
      a: `Yes, combination protocols (such as pairing peels with lasers, or GFC with medical scalp care) are frequently planned for faster, longer-lasting results.`,
    },
  ];

  const stepCards = [
    {
      num: 1,
      title: "Doctor Assessment",
      desc: `Skin or scalp evaluation by Dr. M.M.A. Siddiqui to customize your ${treatment.name} plan.`,
    },
    {
      num: 2,
      title: `Precision ${treatment.name}`,
      desc: `Targeted ${treatment.sessionTime} clinical session in our private Tolichowki suite.`,
    },
    {
      num: 3,
      title: "Soothing Aftercare",
      desc: "Calming barrier serum and clear post-session guidance for lasting results.",
    },
  ];

  return (
    <>
      {/* Sticky Section Anchor Pill Sub-Nav */}
      <div className="sticky top-[73px] z-30 w-full bg-white border-b border-[#E8DCDD] shadow-xs">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-3 flex items-center gap-2.5 overflow-x-auto zelasta-scrollbar">
          {sectionTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-all border ${isActive
                  ? "bg-[#3B182B] text-white border-[#3B182B]"
                  : "bg-white text-[#4A3842] border-[#DFCFD2] hover:border-[#5B2340] hover:text-[#5B2340]"
                  }`}
              >
                {tab.label}
              </a>
            );
          })}
        </div>
      </div>

      {/* 3. OVERVIEW (Full-Width White Band) */}
      <div className="w-full bg-white py-14 sm:py-20">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* 3. OVERVIEW (Professional 2-Image Editorial Layout) */}
          <section id="overview" className="scroll-mt-36">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left: Overlapping 2-Image Editorial Pair (Mobile-Friendly) */}
              <div className="lg:col-span-6">
                <div className="relative w-full max-w-[540px] mx-auto">
                  {/* Primary Wide Clinical Image */}
                  <div className="relative w-[88%] sm:w-[86%] aspect-[4/3] rounded-3xl overflow-hidden border border-[#E8DCDD] shadow-[0_14px_34px_rgba(51,26,40,0.08)] bg-[#FAF3F2]">
                    <Image
                      src={
                        treatment.overviewImages?.[0] ??
                        (treatment.category === "Hair"
                          ? treatment.image === "/images/offer-hair-therapy.jpg"
                            ? "/images/offer-hair-prp.jpg"
                            : "/images/offer-hair-therapy.jpg"
                          : treatment.image ===
                              "/images/zelasta-lifting-hero-desktop.jpg"
                            ? "/images/offer-facials.jpg"
                            : "/images/zelasta-lifting-hero-desktop.jpg")
                      }
                      alt={`${treatment.name} clinical care at Zelasta`}
                      fill
                      sizes="(max-width: 1024px) 90vw, 460px"
                      className={`object-cover ${
                        treatment.overviewImages?.[0]
                          ? "object-center"
                          : "object-[70%_center]"
                      }`}
                      style={
                        treatment.overviewImagePositions?.[0]
                          ? { objectPosition: treatment.overviewImagePositions[0] }
                          : undefined
                      }
                    />
                  </div>

                  {/* Secondary Overlapping Clinical Image */}
                  <div className="relative w-[64%] sm:w-[58%] ml-auto -mt-12 sm:-mt-16 aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden border-4 border-white shadow-[0_18px_40px_rgba(51,26,40,0.14)] bg-[#FAF3F2] z-10">
                    <Image
                      src={
                        treatment.overviewImages?.[1] ??
                        (treatment.category === "Hair"
                          ? treatment.image === "/images/service-hair-gfc-men.jpg"
                            ? "/images/promo-haircare.jpg"
                            : "/images/service-hair-gfc-men.jpg"
                          : treatment.image === "/images/service-peels-melasma.jpg"
                            ? "/images/how-results-glow.jpg"
                            : "/images/service-peels-melasma.jpg")
                      }
                      alt={`${treatment.name} personalized protocol at Zelasta`}
                      fill
                      sizes="(max-width: 1024px) 60vw, 320px"
                      className="object-cover object-center"
                      style={
                        treatment.overviewImagePositions?.[1]
                          ? { objectPosition: treatment.overviewImagePositions[1] }
                          : undefined
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Right: Clean Editorial Summary */}
              <div className="lg:col-span-6">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFE1E4] text-[#5B2340] text-[10px] tracking-[0.18em] uppercase font-semibold">
                  OVERVIEW
                </span>
                <h2 className="mt-3 font-serif text-[34px] sm:text-[44px] leading-[1.15] text-[#331A28] font-normal">
                  What is{" "}
                  <span className="text-[#5B2340]">
                    {treatment.name}
                  </span>
                  ?
                </h2>
                <div className="mt-3.5 w-14 h-[2px] bg-[#5B2340]" />

                <p className="mt-4 text-[15px] leading-[1.75] text-[#331A28] font-medium">
                  {treatment.tagline}
                </p>
                <p className="mt-2.5 text-[14.5px] leading-[1.75] text-[#5C4A53]">
                  {treatment.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {treatment.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-3 text-[14px] text-[#331A28] font-medium"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#3B182B] text-white text-[10px] flex items-center justify-center shrink-0">
                        &#10003;
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-[#E8DCDD] flex items-center gap-3 text-[12px] text-[#5B2340] font-semibold tracking-[0.06em] uppercase">
                  <span>
                    {discountLabel} {treatment.category} Services
                  </span>
                  <span className="text-[#D9C5C8]">&bull;</span>
                  <span>Free Consultation</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* 3B. CLINIC DISCOUNT OFFER BANNER (After Overview) */}
      <section className="w-full bg-[#3B182B] text-white py-10 sm:py-12 border-t border-b border-[#5B2340]">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="rounded-3xl bg-gradient-to-r from-[#4E1F38] via-[#5B2340] to-[#3B182B] border border-white/15 p-6 sm:p-8 lg:p-10 shadow-[0_16px_40px_rgba(20,6,14,0.28)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/20 text-[#F5C45E] text-[10.5px] tracking-[0.16em] uppercase font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F5C45E]" />
                <span>LIMITED PERIOD CLINIC OFFER</span>
              </div>
              <h2 className="mt-3.5 font-serif text-[28px] sm:text-[36px] leading-[1.15] text-white font-normal">
                Get{" "}
                <span className="font-semibold text-[#F5C45E]">
                  {discountLabel}
                </span>{" "}
                on {treatment.name}
              </h2>
              <p className="mt-2 text-[13.5px] sm:text-[14.5px] text-[#F2DCE1] leading-relaxed">
                Valid on{" "}
                {treatment.category === "Hair"
                  ? "Hair Care"
                  : "Skin & Laser"}{" "}
                services at Zelasta Clinic, Tolichowki &bull; Every Tuesday{" "}
                <span className="font-semibold text-white">
                  Free Consultation
                </span>{" "}
                with Dr. M.M.A. Siddiqui (30+ Yrs Exp).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0 w-full lg:w-auto">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-[#FAF3F2] hover:bg-white text-[#3B182B] text-[11.5px] tracking-[0.12em] uppercase font-semibold px-6 py-3.5 shadow-sm transition-colors flex-1 sm:flex-initial"
              >
                Claim {discountLabel} &rarr;
              </a>
              <a
                href={`https://wa.me/919177787141?text=${encodeURIComponent(
                  `Hi Zelasta Clinic, I would like to claim the ${discountLabel} offer for ${treatment.name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-[11.5px] tracking-[0.1em] uppercase font-semibold px-6 py-3.5 shadow-sm transition-colors flex-1 sm:flex-initial"
              >
                WhatsApp Offer
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BENEFITS (Overlapping Circular Medallions + White Cards) */}
      <section
        id="benefits"
        className="relative w-full bg-[#FAF3F2] py-16 sm:py-24 border-t border-[#E8DCDD] scroll-mt-32 overflow-hidden"
      >
        <div className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-xl mx-auto mb-12 sm:mb-14">
            <div className="flex items-center justify-center gap-3 mb-3.5">
              <span className="w-12 h-[1px] bg-[#E8DCDD]" />
              <span className="inline-block px-4 py-1 rounded-full bg-[#EFE1E4] text-[#5B2340] text-[10px] tracking-[0.18em] uppercase font-semibold">
                WHY IT WORKS
              </span>
              <span className="w-12 h-[1px] bg-[#E8DCDD]" />
            </div>
            <h2 className="font-serif text-[34px] sm:text-[44px] leading-[1.15] text-[#331A28] font-normal">
              Benefits of{" "}
              <span className="text-[#5B2340]">{treatment.name}</span>
            </h2>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 items-stretch">
            {/* Horizontal Connector Line Behind Circular Medallions */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[112px] left-[12%] right-[12%] h-[1.5px] bg-[#E2D0D5] z-0"
            />

            {benefits.map((b, i) => (
              <div
                key={b.title}
                className="relative z-10 group flex flex-col items-center text-center"
              >
                {/* BENEFIT 01..04 Header */}
                <span className="text-[10px] tracking-[0.22em] uppercase text-[#7A636E] font-semibold">
                  BENEFIT
                </span>
                <span className="font-serif text-[28px] leading-none text-[#5B2340] mt-0.5">
                  0{i + 1}
                </span>

                {/* Circular Icon Medallion overlapping the white card */}
                <div className="relative z-20 mt-4 w-24 h-24 rounded-full bg-gradient-to-br from-[#5B2340] to-[#3B182B] text-white flex items-center justify-center shadow-[0_12px_28px_rgba(59,24,43,0.22)] ring-[6px] ring-white transition-transform duration-300 group-hover:scale-105">
                  {i === 0 && (
                    <svg
                      className="w-10 h-10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m12 3 2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2Z" />
                      <path d="M5 3v3M3.5 4.5h3M19 17v3M17.5 18.5h3" />
                    </svg>
                  )}
                  {i === 1 && (
                    <svg
                      className="w-10 h-10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  )}
                  {i === 2 && (
                    <svg
                      className="w-10 h-10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3.5 2" />
                    </svg>
                  )}
                  {i >= 3 && (
                    <svg
                      className="w-10 h-10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
                      <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
                      <circle cx="20" cy="10" r="2" />
                    </svg>
                  )}
                </div>

                {/* White Card tucked beneath the circular medallion */}
                <div className="w-full flex-1 -mt-12 pt-16 pb-7 px-5 rounded-3xl bg-white border border-[#E8DCDD] shadow-[0_12px_30px_rgba(51,26,40,0.06)] flex flex-col justify-start">
                  <h3 className="font-serif text-[18px] text-[#331A28] leading-snug font-medium">
                    {b.title}
                  </h3>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#6A5760]">
                    {b.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. IS IT FOR YOU? (Centered Header + 2 Illustrated Cards) */}
      <section
        id="suitability"
        className="relative w-full bg-white py-16 sm:py-24 border-t border-[#E8DCDD] scroll-mt-32 overflow-hidden"
      >
        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          {/* Centered Pill + Title */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-12 h-[1px] bg-[#E8DCDD]" />
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFE1E4] text-[#5B2340] text-[11px] tracking-[0.12em] uppercase font-semibold">
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="5" />
                  <path d="M20 21a8 8 0 0 0-16 0" />
                </svg>
                Is It Right for You?
              </span>
              <span className="w-12 h-[1px] bg-[#E8DCDD]" />
            </div>

            <h2 className="font-serif text-[34px] sm:text-[44px] leading-[1.15] text-[#331A28] font-normal">
              Who{" "}
              <span className="text-[#5B2340]">{treatment.name}</span>{" "}
              suits
            </h2>
            <p className="mt-2.5 text-[13.5px] sm:text-[14px] text-[#6A5760] leading-relaxed">
              Dr. M.M.A. Siddiqui confirms suitability during your consultation
              after reviewing your skin or scalp history.
            </p>
          </div>

          {/* 2 Illustrated Suitability Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Card: Good Choice + Portrait */}
            <div className="rounded-3xl bg-[#FAF3F2] border border-[#E8DCDD] overflow-hidden shadow-xs grid grid-cols-1 sm:grid-cols-12 items-stretch min-h-[290px] lg:min-h-[310px]">
              <div className="sm:col-span-7 p-7 sm:p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-8 h-8 rounded-full bg-[#3B182B] text-white flex items-center justify-center shrink-0">
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  <h3 className="font-serif text-[20px] text-[#331A28]">
                    A good choice if you have
                  </h3>
                </div>

                <ul className="space-y-3.5 text-[13px] text-[#4A3842]">
                  {treatment.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#5B2340] text-white text-[9px] flex items-center justify-center shrink-0">
                        &#10003;
                      </span>
                      <span className="leading-snug">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sm:col-span-5 relative h-[280px] sm:h-auto sm:min-h-[290px]">
                <Image
                  src={
                    treatment.category === "Hair"
                      ? "/images/zelasta-hair-hero-desktop.jpg"
                      : "/images/explore-concern-portrait.jpg"
                  }
                  alt={`Suitable candidate for ${treatment.name}`}
                  fill
                  sizes="(max-width: 1024px) 90vw, 260px"
                  className="object-cover object-[center_26%] sm:object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#FAF3F2] to-transparent sm:hidden"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#FAF3F2] to-transparent"
                />
              </div>
            </div>

            {/* Right Card: Not Suitable + Caution Illustration */}
            <div className="rounded-3xl bg-[#EFE1E4]/55 border border-[#E8DCDD] overflow-hidden shadow-xs grid grid-cols-1 sm:grid-cols-12 items-center p-7 sm:p-8 gap-4 min-h-[290px] lg:min-h-[310px]">
              <div className="sm:col-span-8">
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-8 h-8 rounded-full bg-[#8C3B54] text-white flex items-center justify-center shrink-0">
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </svg>
                  </span>
                  <h3 className="font-serif text-[20px] text-[#331A28]">
                    Not suitable, or speak to us first
                  </h3>
                </div>

                <ul className="space-y-3.5 text-[13px] text-[#4A3842]">
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#8C3B54] font-bold text-[15px] leading-none mt-0.5">
                      &times;
                    </span>
                    <span className="leading-snug">
                      Pregnancy or breastfeeding
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#8C3B54] font-bold text-[15px] leading-none mt-0.5">
                      &times;
                    </span>
                    <span className="leading-snug">
                      Active skin infection in the treatment area
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#8C3B54] font-bold text-[15px] leading-none mt-0.5">
                      &times;
                    </span>
                    <span className="leading-snug">
                      Recent isotretinoin or blood thinners: inform the doctor
                    </span>
                  </li>
                </ul>
              </div>

              <div className="sm:col-span-4 flex items-center justify-center">
                <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-white/75 border border-[#E8DCDD] flex items-center justify-center text-[#8C3B54]">
                  <svg
                    className="w-24 h-24 sm:w-28 sm:h-28"
                    viewBox="0 0 64 64"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="32" cy="32" r="24" />
                    <line x1="15" y1="15" x2="49" y2="49" />
                    <path
                      d="M34 19c4 1 6 5 5 10l2 4-2 2v4c0 2-2 3-5 3h-3"
                      stroke="#331A28"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SAFETY & RECOVERY (Centered Header + Illustrated Table & Timeline Cards) */}
      <section
        id="safety"
        className="relative overflow-hidden w-full bg-[#FAF3F2] py-16 sm:py-24 border-t border-[#E8DCDD] scroll-mt-32"
      >
        {/* Subtle Organic Wave Accents in Zelasta Palette */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 520"
          className="pointer-events-none absolute inset-0 w-full h-full text-[#EFE1E4]/85"
          fill="currentColor"
          preserveAspectRatio="none"
        >
          <path d="M0,120 C240,30 420,240 680,150 C960,55 1180,260 1440,140 L1440,520 L0,520 Z" opacity="0.45" />
          <path d="M0,340 C300,260 540,440 860,340 C1120,260 1280,380 1440,300 L1440,520 L0,520 Z" opacity="0.55" />
        </svg>

        <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Centered Header */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-12 h-[1px] bg-[#D8C3C7]" />
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFE1E4] text-[#5B2340] text-[11px] tracking-[0.12em] uppercase font-semibold">
                <svg
                  className="w-3.5 h-3.5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2 4 5.5v6.2c0 5.1 3.4 9.7 8 10.9 4.6-1.2 8-5.8 8-10.9V5.5L12 2Zm1 11h2.5v-2H13V8.5h-2V11H8.5v2H11v2.5h2V13Z" />
                </svg>
                <span>Safety &amp; Recovery</span>
              </span>
              <span className="w-12 h-[1px] bg-[#D8C3C7]" />
            </div>

            <h2 className="font-serif text-[34px] sm:text-[44px] leading-[1.15] text-[#331A28] font-normal">
              {treatment.name}:
              <span className="block text-[#5B2340]">
                side effects and recovery
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            {/* Left Side Effect & Care Table */}
            <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-[#E8DCDD] bg-white shadow-[0_12px_30px_rgba(51,26,40,0.06)]">
              <div className="grid grid-cols-1 sm:grid-cols-2 bg-gradient-to-r from-[#3B182B] to-[#5B2340] text-white text-[12px] tracking-[0.04em] font-semibold">
                <div className="flex items-center gap-2.5 px-5 sm:px-6 py-4 sm:border-r sm:border-white/20">
                  <svg
                    className="w-4 h-4 text-[#F2C7D0] shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 3 2 20h20L12 3Zm1 13h-2v-2h2v2Zm0-4h-2V8h2v4Z" />
                  </svg>
                  <span>Possible Side Effect</span>
                </div>
                <div className="hidden sm:flex items-center gap-2.5 px-5 sm:px-6 py-4">
                  <svg
                    className="w-4 h-4 text-[#F2C7D0] shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9 18h6" />
                    <path d="M10 22h4" />
                    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
                  </svg>
                  <span>How We Manage It</span>
                </div>
              </div>

              <div className="divide-y divide-[#F0E6E8] text-[13px]">
                {[
                  {
                    effect: "Mild redness or warmth",
                    care: "Soothing cooling gel; settles within a few hours.",
                    icon: "warmth",
                  },
                  {
                    effect: "Temporary sensitivity",
                    care: "Gentle barrier cream & broad-spectrum SPF 50.",
                    icon: "shield",
                  },
                  {
                    effect: "Light dryness or flaking",
                    care: "Hydrating medical moisturizer for 2–3 days.",
                    icon: "drop",
                  },
                ].map((row) => (
                  <div
                    key={row.effect}
                    className="grid grid-cols-1 sm:grid-cols-2"
                  >
                    <div className="flex items-center gap-3.5 px-5 sm:px-6 py-5 sm:border-r sm:border-[#EFE1E4]">
                      <span className="w-11 h-11 rounded-full bg-[#EFE1E4] text-[#5B2340] flex items-center justify-center shrink-0">
                        {row.icon === "warmth" && (
                          <svg
                            className="w-5 h-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <circle cx="12" cy="12" r="4" />
                            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                          </svg>
                        )}
                        {row.icon === "shield" && (
                          <svg
                            className="w-5 h-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            <path d="m9 12 2 2 4-4" />
                          </svg>
                        )}
                        {row.icon === "drop" && (
                          <svg
                            className="w-5 h-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                          </svg>
                        )}
                      </span>
                      <span className="font-semibold text-[#331A28] leading-snug">
                        {row.effect}
                      </span>
                    </div>
                    <div className="px-5 sm:px-6 pb-5 pt-0 sm:py-5 flex items-center text-[#5C4A53] leading-relaxed">
                      {row.care}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Recovery Timeline Cards with Vertical Divider */}
            <div className="lg:col-span-5 space-y-3.5">
              {[
                {
                  time: "First 24 Hours",
                  note: "Keep the area clean; avoid touching or heavy exercise.",
                  badge: "grid",
                },
                {
                  time: "Day 1",
                  note: "Avoid harsh scrubs, steam, or direct midday sun.",
                  badge: "check",
                },
                {
                  time: "Day 3 – 7",
                  note: "Skin/scalp feels calm; early glow or relief begins.",
                  badge: "3-7",
                },
                {
                  time: "Week 2+",
                  note: "Follow-up check with Dr. Siddiqui if scheduled.",
                  badge: "2+",
                },
              ].map((step) => (
                <div
                  key={step.time}
                  className="rounded-2xl bg-white border border-[#E8DCDD] px-4 py-3.5 shadow-[0_6px_18px_rgba(51,26,40,0.04)] flex items-center gap-3.5"
                >
                  <span className="w-10 h-10 rounded-full bg-[#EFE1E4] text-[#5B2340] flex items-center justify-center shrink-0">
                    {step.badge === "grid" || step.badge === "check" ? (
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                        <line x1="16" x2="16" y1="2" y2="6" />
                        <line x1="8" x2="8" y1="2" y2="6" />
                        <line x1="3" x2="21" y1="10" y2="10" />
                        {step.badge === "check" && <path d="m9 15 2 2 4-4" />}
                      </svg>
                    ) : (
                      <span className="text-[10px] font-bold tracking-tight">
                        {step.badge}
                      </span>
                    )}
                  </span>

                  <span
                    aria-hidden="true"
                    className="h-9 w-[1px] bg-[#E8DCDD] shrink-0"
                  />

                  <div>
                    <p className="text-[13.5px] font-semibold text-[#5B2340]">
                      {step.time}
                    </p>
                    <p className="text-[12.5px] text-[#5C4A53] mt-0.5 leading-snug">
                      {step.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS */}
      <ReviewsSection />

      {/* 8B. WHY CLIENTS TRUST ZELASTA */}
      <CredentialsSection />

      {/* 9. FAQS (Centered Header + Styled Accordion Cards) */}
      <section
        id="faqs"
        className="w-full bg-white py-16 sm:py-24 border-t border-[#E8DCDD] scroll-mt-32"
      >
        <div className="max-w-[980px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Centered Header */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-12 h-[1px] bg-[#E8DCDD]" />
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#EFE1E4] text-[#5B2340] text-[10.5px] tracking-[0.16em] uppercase font-semibold">
                GOOD TO KNOW
              </span>
              <span className="w-12 h-[1px] bg-[#E8DCDD]" />
            </div>

            <h2 className="font-serif text-[34px] sm:text-[44px] leading-[1.15] text-[#331A28] font-normal">
              Frequently asked questions on{" "}
              <span className="text-[#5B2340]">{treatment.name}</span>
            </h2>
          </div>

          <div className="space-y-3.5">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-all duration-200 ${
                    isOpen
                      ? "bg-white border-[#D5B8BE] shadow-[0_10px_28px_rgba(51,26,40,0.06)]"
                      : "bg-[#FAF3F2] border-[#E8DCDD] hover:border-[#D5B8BE]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-[#EFE1E4] text-[#5B2340] text-[11px] font-bold flex items-center justify-center shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="font-serif text-[17px] sm:text-[18.5px] text-[#331A28] leading-snug">
                        {item.q}
                      </span>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#3B182B] text-white border-[#3B182B]"
                          : "bg-white text-[#5B2340] border-[#E8DCDD]"
                      }`}
                    >
                      <svg
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-0 text-[13.5px] sm:text-[14px] leading-[1.7] text-[#5C4A53] border-t border-[#F0E6E8]">
                      <p className="pt-4 sm:pl-10">{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
