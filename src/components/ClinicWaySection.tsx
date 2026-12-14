import Image from "next/image";

const clinicHighlights = [
  {
    title: "Individual Program for Each Client",
    subtitle: "Personalised Skin & Hair Protocols",
    image: "/images/zelasta-laser-hero-desktop.jpg",
    alt: "Private luxury dermatology suite at Zelasta Skin and Hair Clinic",
  },
  {
    title: "A Holistic Medical Approach",
    subtitle: "Doctor-Led Laser, Hair & Aesthetic Care",
    image: "/images/veloura-facial-hero.jpg",
    alt: "Gentle clinical facial treatment room at Zelasta Skin and Hair Clinic",
  },
];

export default function ClinicWaySection() {
  return (
    <section
      id="clinic-way"
      className="w-full bg-white py-16 sm:py-20 border-t border-[#F0E6E8]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A636E] font-medium mb-2">
            THE ZELASTA WAY
          </p>

          <h2 className="font-serif text-[32px] sm:text-[42px] leading-[1.16] text-[#331A28] font-normal">
            Discover The Gateway To Extraordinary
            <br className="hidden sm:block" /> Beauty At{" "}
            <span className="italic text-[#5B2340]">Zelasta</span>
          </h2>

          {/* Delicate Botanical Divider */}
          <div className="mt-4 flex items-center justify-center gap-3 text-[#C89AA3]">
            <span className="w-12 h-[1px] bg-[#DEC6CA]" />
            <svg
              className="w-4 h-4 text-[#7D3C5C]"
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
        </div>

        {/* Two Large Clinic Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {clinicHighlights.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl h-[280px] sm:h-[340px] lg:h-[370px] border border-[#E8DCDD] shadow-[0_12px_32px_rgba(51,26,40,0.08)]"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 660px"
                className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
              />

              {/* Bottom Plum Gradient Overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#3B182B]/85 via-[#3B182B]/25 to-transparent"
              />

              {/* Bottom-Left Leaf + Caption */}
              <div className="absolute bottom-6 left-6 right-6 z-10">
                <div className="flex items-center gap-2 text-[#F2C7D0] mb-1.5">
                  <svg
                    className="w-4 h-4 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                  </svg>
                  <span className="text-[11px] tracking-[0.14em] uppercase font-medium">
                    {item.subtitle}
                  </span>
                </div>

                <h3 className="font-serif text-[22px] sm:text-[26px] text-white font-normal leading-snug">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
