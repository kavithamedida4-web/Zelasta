import Image from "next/image";

const steps = [
  {
    step: "Step 01",
    title: "Consultation & Diagnosis",
    description:
      "Meet Dr. M.M.A. Siddiqui (30+ yrs experience) for a thorough skin or scalp assessment and clear treatment plan.",
    image: "/images/doctor-siddiqui.jpg",
    alt: "Private dermatology consultation with Dr. M.M.A. Siddiqui at Zelasta Clinic",
    objectPos: "object-[center_18%]",
    tabBg: "bg-[#FAF3F2]",
    cardBg: "bg-[#FAF3F2]",
    border: "border-[#E8DCDD]",
    fillHex: "#FAF3F2",
  },
  {
    step: "Step 02",
    title: "Personalized Treatment",
    description:
      "Receive tailored Skin, Laser, or Hair protocols—from Hydra Facials and Pico Laser to GFC, PRP & Hair Transplantation.",
    image: "/images/offer-facials.jpg",
    alt: "Personalized skin and laser session at Zelasta",
    objectPos: "object-center",
    tabBg: "bg-[#EFE1E4]",
    cardBg: "bg-[#EFE1E4]",
    border: "border-[#E8DCDD]",
    fillHex: "#EFE1E4",
  },
  {
    step: "Step 03",
    title: "Visible Results & Care",
    description:
      "Enjoy minimal downtime with guided post-session aftercare, routine check-ins, and lasting radiance.",
    image: "/images/how-results-glow.jpg",
    alt: "Radiant glowing skin results and guided aftercare at Zelasta",
    objectPos: "object-[center_38%]",
    tabBg: "bg-[#FAF3F2]",
    cardBg: "bg-[#FAF3F2]",
    border: "border-[#E8DCDD]",
    fillHex: "#FAF3F2",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="w-full bg-white py-16 sm:py-20 border-t border-[#F0E6E8]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A636E] font-medium mb-2">
            THE ZELASTA PROCESS
          </p>
          <h2 className="font-serif text-[34px] sm:text-[44px] leading-[1.15] text-[#331A28] font-normal">
            How It <span className="italic text-[#5B2340]">Works</span>
          </h2>
          <p className="mt-3 text-[13.5px] sm:text-[14px] text-[#6A5760] leading-relaxed">
            Three simple steps from your initial consultation at Tolichowki to
            safe, lasting skin and hair results.
          </p>
        </div>

        {/* 3 Folder-Tab Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {steps.map((item) => (
            <div key={item.step} className="flex flex-col group">
              {/* Top Folder Tab + Concave Corner Fillet */}
              <div className="flex items-end">
                <div
                  className={`${item.tabBg} rounded-t-2xl px-6 pt-3 pb-2 border-t border-l border-r ${item.border} relative z-10`}
                >
                  <span className="text-[11px] tracking-[0.16em] uppercase font-semibold text-[#5B2340]">
                    {item.step}
                  </span>
                </div>

                {/* Smooth Concave Folder Notch */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="w-5 h-5 -ml-[1px] shrink-0"
                  fill="none"
                >
                  <path
                    d="M0 0 C0 11 9 20 20 20 L0 20 Z"
                    fill={item.fillHex}
                  />
                </svg>
              </div>

              {/* Main Folder Card Body */}
              <div
                className={`${item.cardBg} rounded-b-3xl rounded-tr-3xl p-6 sm:p-7 border ${item.border} -mt-[1px] flex-1 flex flex-col justify-between shadow-[0_10px_26px_rgba(51,26,40,0.05)]`}
              >
                <div>
                  <h3 className="font-serif text-[23px] sm:text-[25px] leading-snug font-normal text-[#331A28]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#6A5760]">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Visual Frame */}
                <div className="mt-6 relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-black/5">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className={`object-cover ${item.objectPos} group-hover:scale-[1.03] transition-transform duration-500`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
