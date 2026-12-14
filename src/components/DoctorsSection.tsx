import Image from "next/image";
import Link from "next/link";

const doctors = [
  {
    initials: "MS",
    name: "DR. M.M.A. SIDDIQUI",
    credentials: "MBBS, DDVL (OSM), DNB (DERM/MED) — Chief Dermatologist",
    experience: "30+ YRS EXPERIENCE",
    featured: true,
    image: "/images/doctor-siddiqui.jpg",
  },
  {
    initials: "AK",
    name: "DR. AYESHA KHAN",
    credentials: "M.B.B.S., M.D. (Dermatology) — Skin & Laser Specialist",
    experience: "10+ YRS EXPERIENCE",
    featured: false,
    image: "/images/doctor-ayesha.jpg",
  },
  {
    initials: "FN",
    name: "DR. FARAH NAAZ",
    credentials: "M.B.B.S., D.D.V.L. — Hair Restoration & Trichology",
    experience: "8+ YRS EXPERIENCE",
    featured: false,
    image: "/images/doctor-farah.jpg",
  },
  {
    initials: "AR",
    name: "DR. ARJUN RAO",
    credentials: "M.B.B.S., M.D. — Aesthetics, HIFU & Hair Transplant",
    experience: "7+ YRS EXPERIENCE",
    featured: false,
    image: "/images/doctor-arjun.jpg",
  },
];

export default function DoctorsSection() {
  return (
    <section
      id="doctors"
      className="relative w-full bg-[#FAF3F2] py-16 sm:py-20 border-t border-[#E8DCDD] overflow-hidden"
    >
      {/* Subtle decorative botanical contour on top-right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="pointer-events-none hidden md:block absolute top-4 right-4 w-44 h-44 text-[#D9BFC4] opacity-55"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M20 200 C80 140 130 90 195 25" />
        <path d="M90 130 C75 105 90 85 110 95" />
        <path d="M125 95 C110 70 125 50 145 60" />
        <path d="M155 65 C175 65 185 80 168 95" />
        <path d="M115 105 C140 105 150 122 132 135" />
      </svg>

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A636E] font-medium mb-2">
            YOUR DOCTORS
          </p>
          <h2 className="font-serif text-[34px] sm:text-[44px] leading-[1.15] text-[#331A28] font-normal">
            Meet The Masters Of{" "}
            <span className="italic text-[#5B2340]">Aesthetics</span>
          </h2>

          {/* Delicate Botanical Divider */}
          <div className="my-3.5 flex items-center justify-center gap-3 text-[#C89AA3]">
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

        {/* Circular Doctors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {doctors.map((doctor) => (
            <div
              key={doctor.name}
              className="text-center flex flex-col items-center"
            >
              {/* Double-Ring Circular Portrait or Monogram Crest */}
              <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full p-1.5 border border-[#D9C5C8] bg-white shadow-[0_8px_24px_rgba(51,26,40,0.06)]">
                {doctor.image ? (
                  <div className="relative w-full h-full rounded-full overflow-hidden">
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      fill
                      sizes="180px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div
                    className={`relative w-full h-full rounded-full flex flex-col items-center justify-center ${
                      doctor.featured
                        ? "bg-gradient-to-br from-[#5B2340] to-[#3B182B] text-[#FAF3F2]"
                        : "bg-gradient-to-br from-[#F7EAE8] to-[#EFE1E4] text-[#5B2340]"
                    }`}
                  >
                    <span className="font-serif text-[40px] sm:text-[44px] tracking-wide leading-none">
                      {doctor.initials}
                    </span>
                    <span
                      className={`mt-2 text-[8px] tracking-[0.24em] uppercase font-medium ${
                        doctor.featured ? "text-[#F2C7D0]" : "text-[#7A636E]"
                      }`}
                    >
                      ZELASTA MD
                    </span>
                  </div>
                )}
              </div>

              <h3 className="mt-5 font-serif text-[16px] tracking-[0.06em] uppercase text-[#331A28] font-medium">
                {doctor.name}
              </h3>

              <p className="mt-2 text-[12px] leading-[1.6] text-[#6A5760] max-w-[240px]">
                {doctor.credentials}
              </p>

              <span className="mt-2.5 text-[11px] tracking-[0.14em] uppercase font-semibold text-[#5B2340]">
                {doctor.experience}
              </span>
            </div>
          ))}
        </div>

        {/* Centered Outlined Pill CTA */}
        <div className="mt-12 text-center">
          <Link
            href="#book"
            className="inline-flex items-center justify-center rounded-full border border-[#5B2340] text-[#331A28] hover:bg-[#5B2340] hover:text-white text-[11px] tracking-[0.14em] uppercase font-semibold px-8 py-3.5 transition-colors"
          >
            BOOK TUESDAY FREE CONSULTATION
          </Link>
        </div>
      </div>
    </section>
  );
}
