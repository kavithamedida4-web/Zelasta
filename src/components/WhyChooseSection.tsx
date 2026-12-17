import Image from "next/image";
import Link from "next/link";

const highlights = [
  "M.D. (Dermatology, Venereology & Leprosy)",
  "KNRUHS & Deccan College of Medical Sciences",
  "GFC, Exosomes, QR678 & Hair Transplant",
  "HydraFacial, HIFU, CO2 & Carbon Laser",
  "Transparent Pricing & Guided Aftercare",
  "30% OFF Skin & 20% OFF Hair Services (Limited Offer)",
];

export default function WhyChooseSection() {
  return (
    <section
      id="about"
      className="w-full bg-white py-16 sm:py-20 border-t border-[#F0E6E8]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Dual Hair & Face Clinic Photo Collage + Google Rating */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
            {/* Tall Face Clinic Photo */}
            <div className="col-span-7 relative min-h-[360px] sm:min-h-[430px] rounded-3xl overflow-hidden border border-[#E8DCDD] shadow-[0_12px_32px_rgba(51,26,40,0.08)]">
              <Image
                src="/images/zelasta-lifting-hero-desktop.jpg"
                alt="Dermatologist performing personalized skin treatment at Zelasta Skin and Hair Clinic"
                fill
                sizes="(max-width: 1024px) 60vw, 380px"
                className="object-cover object-[72%_center]"
              />
            </div>

            {/* Right Stack: Google Rating Card + Hair Clinic Photo */}
            <div className="col-span-5 flex flex-col gap-4">
              {/* Google Rating Card */}
              <div className="rounded-2xl bg-[#FAF3F2] border border-[#E8DCDD] p-3 sm:p-5 shadow-sm">
                <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                  <span className="w-6 h-6 shrink-0 rounded-full bg-white border border-[#E8DCDD] flex items-center justify-center font-bold text-[12px] text-[#5B2340]">
                    G
                  </span>
                  <div className="flex items-center gap-0.5 text-[#D89B2B] shrink-0">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <svg
                        key={s}
                        className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 fill-current"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-[12.5px] sm:text-[13px] font-bold text-[#331A28] ml-0.5 shrink-0">
                    4.9
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-[#6A5760]">
                  850+ verified patient reviews
                </p>
              </div>

              {/* Hair Clinic Photo */}
              <div className="relative flex-1 min-h-[240px] sm:min-h-[290px] rounded-3xl overflow-hidden border border-[#E8DCDD] shadow-[0_12px_32px_rgba(51,26,40,0.08)]">
                <Image
                  src="/images/offer-hair-prp.jpg"
                  alt="Precision hair and scalp therapy at Zelasta Skin and Hair Clinic"
                  fill
                  sizes="(max-width: 1024px) 40vw, 280px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Column: The Zelasta Standard & Checklist */}
          <div className="lg:col-span-6">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#B5822A] font-semibold mb-2">
              THE ZELASTA STANDARD
            </p>

            <h2 className="font-serif text-[34px] sm:text-[44px] leading-[1.15] text-[#3B182B] font-normal">
              Why choose{" "}
              <span className="text-[#B5822A]">Zelasta</span>
            </h2>

            <p className="mt-3 text-[14px] text-[#6A5760] leading-relaxed max-w-lg">
              Personalized skin &amp; hair care for women and men led by{" "}
              <span className="font-semibold text-[#3B182B]">
                Dr. Moaz Mirza Moazam Baig, M.D. (D.V.L.)
              </span>{" "}
              at Liberty Plaza, Tolichowki, Hyderabad.
            </p>

            {/* 2-Column Boxless Checklist */}
            <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#5B2340] border border-[#D4A446]/50 text-[#F5C45E] flex items-center justify-center shrink-0">
                    <svg
                      className="w-3 h-3"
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
                  <span className="text-[13.5px] leading-[1.55] text-[#4A3842]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* Bottom CTA Row */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                href="#book"
                className="inline-flex items-center justify-center bg-[#5B2340] hover:bg-[#491b33] text-white text-[11px] tracking-[0.12em] uppercase font-semibold px-7 py-3.5 rounded-full shadow-[0_8px_22px_rgba(91,35,64,0.22)] transition-all"
              >
                BOOK A CONSULTATION
              </Link>

              <a
                href="tel:+919177787141"
                className="inline-flex items-center gap-3 group"
              >
                <span className="w-10 h-10 rounded-full border border-[#D4A446]/65 group-hover:border-[#B5822A] flex items-center justify-center text-[#B5822A] transition-colors">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[10px] tracking-[0.16em] uppercase text-[#7A636E] font-medium">
                    CALL THE CLINIC
                  </span>
                  <span className="text-[14px] font-semibold text-[#331A28] group-hover:text-[#5B2340] transition-colors">
                    +91 91777 87141
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
