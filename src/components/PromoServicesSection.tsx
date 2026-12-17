import Image from "next/image";
import Link from "next/link";

export default function PromoServicesSection() {
  return (
    <section id="services" className="w-full bg-white py-14 sm:py-16">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="mb-8 sm:mb-10">
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#B5822A] font-semibold mb-2">
            CURATED TREATMENTS
          </p>
          <h2 className="font-serif text-[34px] sm:text-[44px] leading-[1.15] text-[#3B182B] font-normal">
            Our Signature{" "}
            <span className="text-[#B5822A]">Services</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1: Hair Restoration & Transplant */}
          <div className="relative overflow-hidden rounded-2xl bg-[#FAF3F2] min-h-[270px] sm:min-h-[290px] flex items-center border border-[#E8DCDD]">
            <div className="relative z-10 p-7 sm:p-9 max-w-[62%] sm:max-w-[58%]">
              <span className="inline-block bg-[#7D3C5C] border border-[#D4A446]/55 text-white text-[11px] tracking-[0.06em] uppercase font-medium px-4 py-1.5 rounded-full mb-4">
                20% OFF Hair Services
              </span>

              <h2 className="font-serif text-[26px] sm:text-[30px] font-normal leading-[1.18] text-[#3B182B] mb-2.5">
                Special{" "}
                <span className="text-[#B5822A]">Hair Care</span>{" "}
                Treatments
              </h2>

              <p className="text-[13px] text-[#6A5760] leading-relaxed mb-6">
                Hair Transplantation, Laser Hair Removal, Exosomes, GFC, PRP,
                QR678 &amp; Hair Fillers.
              </p>

              <Link
                href="/treatments/hair-transplantation"
                className="inline-flex items-center gap-2.5 bg-[#5B2340] hover:bg-[#491b33] text-white text-[12px] tracking-[0.08em] uppercase font-semibold px-6 py-2.5 rounded-full shadow-[0_6px_18px_rgba(91,35,64,0.2)] transition-colors"
              >
                <span>Explore Hair Care</span>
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

            <div
              className="absolute right-0 top-0 bottom-0 w-[46%] sm:w-[48%] pointer-events-none"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0%, #000 24%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, #000 24%)",
              }}
            >
              <Image
                src="/images/promo-haircare.jpg"
                alt="Woman with glossy chestnut hair beside a tropical green leaf"
                fill
                sizes="(max-width: 1024px) 50vw, 320px"
                className="object-cover object-top mix-blend-multiply"
              />
            </div>
          </div>

          {/* Card 2: Skin & Laser Treatments */}
          <div className="relative overflow-hidden rounded-2xl bg-[#5B2340] min-h-[270px] sm:min-h-[290px] flex items-center shadow-[0_12px_30px_rgba(91,35,64,0.14)]">
            <div className="relative z-10 p-7 sm:p-9 max-w-[62%] sm:max-w-[58%]">
              <span className="inline-block bg-[#F5C45E]/15 border border-[#F5C45E]/45 text-[#F5C45E] text-[11px] tracking-[0.06em] uppercase font-medium px-4 py-1.5 rounded-full mb-4">
                30% OFF Skin Services
              </span>

              <h2 className="font-serif text-[26px] sm:text-[30px] font-normal leading-[1.18] text-white mb-2.5">
                Save Big on
                <br />
                <span className="text-[#F5C45E]">Skin &amp; Laser</span>
              </h2>

              <p className="text-[13px] text-white/80 leading-relaxed mb-6">
                Hydra Facials, Carbon Laser, Pico Laser, Anti-Wrinkle, Dermal
                Fillers &amp; Acne Scar Care.
              </p>

              <Link
                href="/treatments/hydra-facials-and-all"
                className="inline-flex items-center gap-2.5 bg-white hover:bg-[#FAF3F2] text-[#331A28] text-[12px] tracking-[0.08em] uppercase font-semibold px-6 py-2.5 rounded-full transition-colors"
              >
                <span>Explore Skin Care</span>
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

            <div
              className="absolute right-0 top-0 bottom-0 w-[46%] sm:w-[48%] pointer-events-none"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0%, #000 14%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, #000 14%)",
              }}
            >
              <Image
                src="/images/promo-skincare.jpg"
                alt="Woman in white spa headband applying a hydrating facial sheet mask"
                fill
                sizes="(max-width: 1024px) 50vw, 320px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
