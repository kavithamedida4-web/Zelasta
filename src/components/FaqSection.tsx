"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "Who leads consultations and treatments at Zelasta?",
    answer:
      "All consultations and treatment protocols at Zelasta Skin and Hair Clinic are led by Dr. M.M.A. Siddiqui (MBBS, DDVL, DNB), a senior dermatologist with 30+ years of clinical experience in skin, hair, and laser care.",
  },
  {
    question: "When is the Free Consultation available?",
    answer:
      "We offer a Free Consultation at our Tolichowki, Hyderabad clinic (including Free Consultations every Tuesday). You can also avail 30% OFF on Skin services and 20% OFF on Hair services as a Limited Period Offer.",
  },
  {
    question: "What Hair & Skin treatments do you offer?",
    answer:
      "Our Hair Clinic offers Hair Transplantation (starting ₹40,000), Laser Hair Removal, Exosomes, Alopecia care, GFC, PRP, QR678, and Hair Fillers. Our Skin Clinic covers Anti-Wrinkle, Dermal Fillers, Profhilo, Pigmentation & Melasma care, Pico & Carbon Laser, Acne & Scar protocols (MNRF, Subcision, Dermapen), and Hydra Facials.",
  },
  {
    question: "Are your treatments suitable for both women and men?",
    answer:
      "Yes. Every skin, hair, and laser plan is individually customized for both women and men based on your skin type, scalp density, and clinical goals.",
  },
  {
    question: "Can I book a Video Consultation before visiting the clinic?",
    answer:
      "Yes. You can choose either 'Visit a clinic' or 'Video consultation' in our booking form below, or call +91 91777 87141 to speak with our clinic team.",
  },
  {
    question: "Where is Zelasta Skin and Hair Clinic located?",
    answer:
      "We are located at Liberty Plaza, 3rd Floor, 307, Tolichowki, Hyderabad (beside Sri Chaitanya Academy).",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faqs"
      className="w-full bg-[#FAF3F2] py-16 sm:py-20 border-t border-[#E8DCDD]"
    >
      <div className="max-w-[980px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#EFE1E4] text-[#5B2340] text-[10.5px] tracking-[0.16em] uppercase font-semibold mb-4">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-serif text-[34px] sm:text-[44px] leading-[1.15] text-[#331A28] font-normal">
            Common <span className="text-[#5B2340]">Questions</span>
          </h2>
          <p className="mt-3 text-[13.5px] sm:text-[14px] text-[#6A5760] leading-relaxed">
            Clear answers about consultations, treatments, and visiting Zelasta
            Skin and Hair Clinic in Tolichowki, Hyderabad.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-2xl bg-white border border-[#E8DCDD] overflow-hidden shadow-[0_6px_20px_rgba(51,26,40,0.04)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-serif text-[18px] sm:text-[19px] text-[#331A28] font-normal leading-snug">
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[#3B182B] text-white border-[#3B182B]"
                        : "bg-[#FAF3F2] text-[#5B2340] border-[#E8DCDD]"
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
                  <div className="px-6 pb-5 pt-0 text-[13.5px] sm:text-[14px] leading-[1.7] text-[#6A5760] border-t border-[#F2E6E8]">
                    <p className="pt-4">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
