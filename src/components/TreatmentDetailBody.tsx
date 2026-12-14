"use client";

import { useState } from "react";
import Image from "next/image";
import { getTreatmentBenefits, type Treatment } from "@/data/treatments";

const sectionTabs = [
  { id: "overview", label: "Overview" },
  { id: "benefits", label: "Benefits" },
  { id: "suitability", label: "Is it for you?" },
  { id: "safety", label: "Safety" },
  { id: "faqs", label: "FAQ's" },
];

export default function TreatmentDetailBody({
  treatment,
}: {
  treatment: Treatment;
}) {
  const [activeTab, setActiveTab] = useState("overview");
  const [openFaq, setOpenFaq] = useState<number>(0);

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
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-3 flex items-center gap-2.5 overflow-x-auto no-scrollbar">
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

      {/* Main Centered Content Layout */}
      <div className="w-full bg-white py-12 sm:py-16">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
          {/* 1. Trust Stats Bar */}
          <div className="rounded-2xl bg-white border border-[#E8DCDD] grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#F0E6E8]">
            {[
              { val: "★ 4.9", label: "GOOGLE REVIEWS" },
              { val: "15,000+", label: "HAPPY CLIENTS" },
              { val: "30+ Yrs", label: "EXPERIENCE" },
              { val: "M.D.", label: "DERMATOLOGIST-LED" },
              { val: "40% OFF", label: "ON ALL SERVICES" },
            ].map((stat) => (
              <div key={stat.label} className="p-4 sm:p-5 text-center sm:text-left">
                <p className="font-serif text-[20px] text-[#331A28]">
                  {stat.val}
                </p>
                <p className="mt-0.5 text-[9.5px] tracking-[0.14em] uppercase text-[#7A636E] font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* 3. OVERVIEW */}
            <section
              id="overview"
              className="scroll-mt-36 rounded-3xl bg-[#FAF3F2] border border-[#E8DCDD] p-6 sm:p-10 shadow-xs"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-7">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFE1E4] text-[#5B2340] text-[10px] tracking-[0.18em] uppercase font-semibold">
                    OVERVIEW
                  </span>
                  <h2 className="mt-3 font-serif text-[28px] sm:text-[34px] leading-tight text-[#331A28]">
                    What is{" "}
                    <span className="italic text-[#5B2340]">
                      {treatment.name}
                    </span>
                    ?
                  </h2>
                <div className="mt-3 w-12 h-[2px] bg-[#5B2340]" />

                <p className="mt-4 text-[14.5px] leading-[1.75] text-[#5C4A53]">
                  {treatment.tagline}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {treatment.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-3 rounded-xl bg-white border border-[#E8DCDD] px-4 py-2.5 text-[13.5px] text-[#331A28] font-medium shadow-2xs"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#3B182B] text-white text-[11px] flex items-center justify-center shrink-0">
                        &#10003;
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

          <div className="md:col-span-5 relative h-[280px] sm:h-[310px] rounded-2xl overflow-hidden border border-[#E8DCDD] shadow-md">
            <Image
              src={
                treatment.category === "Hair"
                  ? treatment.image === "/images/offer-hair-therapy.jpg"
                    ? "/images/offer-hair-prp.jpg"
                    : "/images/offer-hair-therapy.jpg"
                  : treatment.image ===
                    "/images/zelasta-lifting-hero-desktop.jpg"
                    ? "/images/offer-facials.jpg"
                    : "/images/zelasta-lifting-hero-desktop.jpg"
              }
              alt={`${treatment.name} clinical procedure at Zelasta`}
              fill
              sizes="400px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4. BENEFITS (01 - 06 Numbered Grid) */}
      <section id="benefits" className="scroll-mt-36">
        <p className="text-[10.5px] tracking-[0.2em] uppercase text-[#7A636E] font-semibold">
          WHY IT WORKS
        </p>
        <h2 className="mt-1 font-serif text-[30px] sm:text-[36px] text-[#331A28]">
          Benefits of {treatment.name}
        </h2>
        <div className="mt-2 w-12 h-[1px] bg-[#D5B8BE]" />

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
          {benefits.map((b, i) => (
            <div key={b.title} className="pt-4 border-t border-[#DFCFD2]">
              <span className="font-serif text-[26px] text-[#C48F9B] block leading-none">
                0{i + 1}
              </span>
              <h3 className="mt-2.5 font-serif text-[18px] text-[#331A28]">
                {b.title}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#6A5760]">
                {b.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. IS IT FOR YOU? */}
      <section id="suitability" className="scroll-mt-36">
            <p className="text-[10.5px] tracking-[0.2em] uppercase text-[#7A636E] font-semibold">
              IS IT RIGHT FOR YOU?
            </p>
            <h2 className="mt-1 font-serif text-[30px] sm:text-[36px] text-[#331A28]">
              Who {treatment.name} suits
            </h2>
            <p className="mt-2 text-[13.5px] text-[#6A5760]">
              Dr. M.M.A. Siddiqui confirms suitability during your
              consultation after reviewing your skin or scalp history.
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-[#F3E9EC] border border-[#E2D0D5] p-6">
                <h3 className="font-serif text-[19px] text-[#331A28] mb-3">
                  A good choice if you have
                </h3>
                <ul className="space-y-2 text-[13px] text-[#4A3842]">
                  {treatment.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="text-[#5B2340] font-bold">
                        &#10003;
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-white border border-[#E8DCDD] p-6">
                <h3 className="font-serif text-[19px] text-[#331A28] mb-3">
                  Not suitable, or speak to us first
                </h3>
                <ul className="space-y-2 text-[13px] text-[#5C4A53]">
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#9E6B78]">&times;</span>
                    <span>Pregnancy or breastfeeding</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#9E6B78]">&times;</span>
                    <span>Active skin infection in the treatment area</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#9E6B78]">&times;</span>
                    <span>
                      Recent isotretinoin or blood thinners: inform the doctor
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section >

    {/* 7. SAFETY & RECOVERY */ }
    < section id = "safety" className = "scroll-mt-36" >
            <p className="text-[10.5px] tracking-[0.2em] uppercase text-[#7A636E] font-semibold">
              SAFETY &amp; RECOVERY
            </p>
            <h2 className="mt-1 font-serif text-[30px] sm:text-[36px] text-[#331A28]">
              {treatment.name}: side effects and recovery
            </h2>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-7 overflow-hidden rounded-2xl border border-[#E8DCDD] bg-white">
                <div className="grid grid-cols-2 bg-[#3B182B] text-white text-[11px] tracking-[0.1em] uppercase font-semibold px-5 py-3">
                  <span>Possible side effect</span>
                  <span>How we manage it</span>
                </div>
                <div className="divide-y divide-[#F0E6E8] text-[12.5px]">
                  {[
                    [
                      "Mild redness or warmth",
                      "Soothing cooling gel; settles within a few hours",
                    ],
                    [
                      "Temporary sensitivity",
                      "Gentle barrier cream & broad-spectrum SPF 50",
                    ],
                    [
                      "Light dryness or flaking",
                      "Hydrating medical moisturizer for 2–3 days",
                    ],
                  ].map(([effect, care]) => (
                    <div
                      key={effect}
                      className="grid grid-cols-2 gap-4 px-5 py-3.5"
                    >
                      <span className="font-semibold text-[#331A28]">
                        {effect}
                      </span>
                      <span className="text-[#6A5760]">{care}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-5 space-y-4 text-[12.5px]">
                {[
                  [
                    "FIRST 4 HOURS",
                    "Keep the area clean; avoid touching or heavy exercise",
                  ],
                  [
                    "DAY 1",
                    "Avoid harsh scrubs, steam, or direct midday sun",
                  ],
                  [
                    "DAY 3–7",
                    "Skin/scalp feels calm; early glow or root relief begins",
                  ],
                  [
                    "WEEK 2+",
                    "Follow-up check with Dr. Siddiqui if scheduled",
                  ],
                ].map(([time, note]) => (
                  <div key={time} className="flex items-start gap-3">
                    <span className="mt-1 w-2.5 h-2.5 rounded-full border border-[#5B2340] shrink-0" />
                    <div>
                      <p className="text-[10.5px] tracking-[0.14em] uppercase font-semibold text-[#5B2340]">
                        {time}
                      </p>
                      <p className="text-[#5C4A53] mt-0.5">{note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section >

    {/* 9. FAQS */ }
    < section id = "faqs" className = "scroll-mt-36" >
            <p className="text-[10.5px] tracking-[0.2em] uppercase text-[#7A636E] font-semibold">
              GOOD TO KNOW
            </p>
            <h2 className="mt-1 font-serif text-[30px] sm:text-[36px] text-[#331A28]">
              Frequently asked questions on {treatment.name}
            </h2>

            <div className="mt-6 divide-y divide-[#E8DCDD] border-t border-b border-[#E8DCDD]">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-serif text-[17px] text-[#331A28]">
                        {item.q}
                      </span>
                      <span className="w-7 h-7 rounded-full border border-[#D9C5C8] flex items-center justify-center text-[#5B2340] shrink-0">
                        {isOpen ? "×" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-[13.5px] leading-relaxed text-[#5C4A53] pr-8">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section >
        </div >
      </div >
    </>
  );
}
