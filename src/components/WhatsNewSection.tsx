"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

type FilterTab = "ALL" | "OFFER" | "NEWS & AWARDS";

const filterTabs: FilterTab[] = ["ALL", "OFFER", "NEWS & AWARDS"];

export default function WhatsNewSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("ALL");

  const showOffers = activeTab === "ALL" || activeTab === "OFFER";
  const showNews = activeTab === "NEWS & AWARDS";

  return (
    <section
      id="whats-new"
      className="relative w-full bg-[#FAF3F2] py-16 sm:py-20 overflow-hidden"
    >
      {/* Subtle decorative contour lines on top-right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 180"
        className="pointer-events-none absolute top-0 right-0 w-[480px] opacity-30 text-[#D9BFC4]"
        fill="none"
      >
        <path
          d="M0,40 Q150,10 300,45 T600,30"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M0,75 Q150,45 300,80 T600,65"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M0,110 Q150,80 300,115 T600,100"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M0,145 Q150,115 300,150 T600,135"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-8">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A636E] font-medium mb-2">
            OFFERS &bull; SEASONAL &bull; TRENDING &bull; NEW LAUNCHES
          </p>
          <h2 className="font-serif text-[34px] sm:text-[42px] leading-[1.15] text-[#331A28] font-normal">
            What&rsquo;s new at{" "}
            <span className="italic text-[#5B2340]">Zelasta</span>
          </h2>

          {/* Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {filterTabs.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-full text-[11px] tracking-[0.12em] uppercase font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#5B2340] text-white shadow-[0_6px_16px_rgba(91,35,64,0.2)]"
                      : "bg-transparent border border-[#D9C5C8] text-[#4A3842] hover:border-[#5B2340] hover:text-[#5B2340]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Card Offer Grid */}
        {showOffers && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1: Skin Brightening Packages */}
            <div className="flex flex-col">
              <div className="relative overflow-hidden rounded-2xl bg-[#FFFDFC] border border-[#E8DCDD] p-7 sm:p-8 min-h-[380px] flex flex-col justify-between shadow-[0_8px_28px_rgba(51,26,40,0.05)]">
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#7A636E] font-semibold">
                    LIMITED PERIOD OFFER
                  </p>
                  <p className="font-serif italic text-[17px] text-[#7D3C5C] mt-1">
                    flat
                  </p>

                  <div className="mt-1 flex items-baseline gap-1.5 leading-none">
                    <span className="font-serif text-[64px] sm:text-[72px] text-[#7D3C5C] font-normal tracking-tight">
                      40%
                    </span>
                    <span className="font-serif text-[26px] text-[#331A28] font-medium">
                      OFF
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-[20px] leading-[1.2] tracking-[0.02em] uppercase text-[#331A28] font-medium">
                    ALL SERVICES
                    <br />
                    VALID FOR ANY SERVICE
                  </h3>
                  <p className="mt-1.5 text-[10px] tracking-[0.16em] uppercase text-[#7D3C5C] font-semibold">
                    HYDRAFACIAL &bull; PEELS &bull; CARBON LASER
                  </p>
                </div>

                {/* Bottom CTA */}
                <div className="relative z-10 mt-6">
                  <Link
                    href="#contact"
                    className="inline-flex items-center justify-center bg-[#5B2340] hover:bg-[#491b33] text-white text-[10px] tracking-[0.14em] uppercase font-semibold px-6 py-2.5 rounded-full transition-colors"
                  >
                    BOOK NOW
                  </Link>
                </div>

                {/* Circular Inset Photo */}
                <div className="absolute -bottom-6 -right-6 w-48 h-48 sm:w-52 sm:h-52 rounded-full overflow-hidden border-[6px] border-[#FAF3F2] shadow-lg">
                  <Image
                    src="/images/offer-brightening.jpg"
                    alt="Skin brightening laser toning treatment"
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Card 2: Hair Restoration & PRP Therapy */}
            <div className="flex flex-col">
              <div className="relative overflow-hidden rounded-2xl min-h-[380px] flex flex-col justify-end p-5 sm:p-6 shadow-[0_8px_28px_rgba(51,26,40,0.08)]">
                <Image
                  src="/images/offer-hair-prp.jpg"
                  alt="Hair restoration and PRP scalp therapy at Zelasta Skin and Hair Clinic"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-[#331A28]/20 via-transparent to-[#331A28]/25"
                />

                {/* Floating Inset Offer Card */}
                <div className="relative z-10 bg-[#FFFDFC] rounded-xl p-5 sm:p-6 max-w-[270px] shadow-[0_12px_30px_rgba(34,12,24,0.22)] border border-[#E8DCDD]">
                  <p className="text-[9px] tracking-[0.2em] uppercase text-[#7A636E] font-semibold">
                    HAIR CLINIC SPECIAL
                  </p>
                  <p className="mt-1 font-serif italic text-[13px] leading-snug text-[#7D3C5C]">
                    GFC, Exosomes &amp; QR678.
                  </p>

                  <h3 className="mt-2 font-serif text-[20px] leading-[1.15] uppercase text-[#331A28] font-medium">
                    HAIR TRANSPLANT
                    <br />
                    &amp; GFC THERAPY
                  </h3>

                  <div className="mt-3 flex items-center gap-3">
                    <span className="font-serif text-[22px] font-medium text-[#7D3C5C] whitespace-nowrap">
                      ₹40,000
                    </span>
                    <p className="text-[11px] leading-tight text-[#5C4A53]">
                      Hair Transplant starting*
                    </p>
                  </div>

                  <div className="mt-4">
                    <Link
                      href="#contact"
                      className="inline-flex items-center justify-center bg-[#5B2340] hover:bg-[#491b33] text-white text-[10px] tracking-[0.14em] uppercase font-semibold px-6 py-2.5 rounded-full transition-colors"
                    >
                      BOOK NOW
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Free Consultation */}
            <div className="flex flex-col">
              <div className="relative overflow-hidden rounded-2xl bg-[#3B182B] min-h-[380px] flex flex-col items-center justify-between pt-7 px-6 shadow-[0_8px_28px_rgba(51,26,40,0.14)]">
                <div className="relative z-10 text-center">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#E6C8D0] font-medium">
                    EVERY TUESDAY
                  </p>
                  <h3 className="mt-2 font-serif text-[24px] sm:text-[26px] leading-[1.15] text-white font-medium tracking-wide">
                    FREE CONSULTATION
                  </h3>
                  <p className="font-serif italic text-[17px] text-[#F2C7D0] mt-0.5">
                    with Dr. M.M.A. Siddiqui
                  </p>
                </div>

                {/* Arched Bottom Photo with Overlaid CTA */}
                <div className="relative w-full h-[230px] mt-5 rounded-t-[140px] overflow-hidden">
                  <Image
                    src="/images/offer-facials.jpg"
                    alt="Luxury facial treatment at Zelasta Skin and Hair Clinic"
                    fill
                    sizes="(max-width: 1024px) 100vw, 400px"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#3B182B] via-[#3B182B]/35 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-5 z-10 flex justify-center px-4">
                    <Link
                      href="#contact"
                      className="inline-flex items-center justify-center bg-[#FAF3F2] hover:bg-white text-[#331A28] text-[10px] tracking-[0.14em] uppercase font-semibold px-6 py-2.5 rounded-full shadow-md transition-colors"
                    >
                      BOOK NOW
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* News & Awards Tab View */}
        {showNews && (
          <div className="rounded-2xl bg-white border border-[#E8DCDD] p-8 sm:p-10 text-center">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#7D3C5C] font-semibold mb-2">
              RECOGNITION &amp; PRESS
            </p>
            <h3 className="font-serif text-[26px] text-[#331A28] mb-2">
              30+ Years of Clinical Dermatology Excellence
            </h3>
            <p className="text-[14px] text-[#6A5760] max-w-xl mx-auto">
              Led by Dr. M.M.A. Siddiqui (MBBS, DDVL, DNB), Zelasta Skin and
              Hair Clinic in Tolichowki, Hyderabad delivers trusted skin, hair,
              and laser care for women and men.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
