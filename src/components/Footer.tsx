import Image from "next/image";
import Link from "next/link";

const skinServices = [
  "Anti-Wrinkle Treatment",
  "Dermal Fillers & Profhilo",
  "Pigmentation & Melasma",
  "Carbon & Pico Laser",
  "Acne, MNRF & Subcision",
  "Hydra Facials & Medi Facial",
];

const hairServices = [
  "Hair Transplantation (Starting ₹40,000)",
  "Laser Hair Removal",
  "Exosomes & Hair Treatment",
  "Alopecia Care",
  "GFC & PRP",
  "QR678 & Hair Fillers",
];

const laserServices = [
  "Laser Toning",
  "Laser Skin Resurfacing",
  "Tattoo & Wart Removal",
  "Microblading",
  "IV Treatment & IV Drips",
];

export default function Footer() {
  return (
    <footer
      id="book"
      className="w-full bg-[#3B182B] text-white pt-14 pb-20 sm:pb-10 border-t border-[#5B2340]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-white/15">
          {/* Brand & Doctor Info */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3">
              <Image
                src="/images/zelasta-logo.png"
                alt="Zelasta Skin & Hair Clinic Logo"
                width={46}
                height={54}
                className="h-12 w-auto object-contain shrink-0"
              />
              <div className="flex flex-col leading-none">
                <span className="font-serif text-[28px] tracking-[0.04em] text-[#F5C45E] font-semibold uppercase">
                  Zelasta
                </span>
                <span className="text-[10px] tracking-[0.22em] text-[#E6C8D0] uppercase mt-1 font-medium">
                  SKIN &amp; HAIR CLINIC
                </span>
              </div>
            </div>

            <p className="mt-4 text-[13px] text-white/80 leading-relaxed">
              SKIN &bull; HAIR &bull; LASER &bull; AESTHETICS
              <br />
              Personalised skin &amp; hair care for women &amp; men.
            </p>

            <div className="mt-5 rounded-xl bg-white/10 border border-white/15 p-4">
              <p className="font-serif text-[17px] text-white">
                Dr. M.M.A. Siddiqui
              </p>
              <p className="text-[11px] text-[#E6C8D0] mt-0.5">
                MBBS, DDVL (OSM) &bull; DNB (DERM/MED)
              </p>
              <span className="inline-block mt-2 px-3 py-1 rounded-full bg-[#FAF3F2] text-[#3B182B] text-[10px] tracking-[0.1em] uppercase font-semibold">
                30+ Years Experience
              </span>
            </div>
          </div>

          {/* Skin Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] tracking-[0.18em] uppercase text-[#F2C7D0] font-semibold mb-4">
              Skin Care
            </h3>
            <ul className="space-y-2 text-[13px] text-white/80">
              {skinServices.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Hair Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] tracking-[0.18em] uppercase text-[#F2C7D0] font-semibold mb-4">
              Hair Care
            </h3>
            <ul className="space-y-2 text-[13px] text-white/80">
              {hairServices.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Laser & Clinic Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] tracking-[0.18em] uppercase text-[#F2C7D0] font-semibold mb-4">
              Laser &amp; Visit Us
            </h3>
            <p className="text-[12.5px] text-white/75 leading-relaxed mb-4">
              {laserServices.join(" • ")}
            </p>

            <div className="space-y-2.5 text-[13px]">
              <p className="text-white/90">
                <span className="font-semibold text-[#F2C7D0]">Address:</span>{" "}
                Liberty Plaza, 3rd Floor, 307, Tolichowki, Hyderabad (Beside Sri
                Chaitanya Academy)
              </p>
              <p>
                <span className="font-semibold text-[#F2C7D0]">Call:</span>{" "}
                <a
                  href="tel:+919177787141"
                  className="font-semibold text-white hover:text-[#F2C7D0] transition-colors"
                >
                  +91 91777 87141
                </a>
              </p>
              <p className="inline-block px-3 py-1 rounded-full bg-white/15 text-[#F2C7D0] text-[11px] font-medium">
                Every Tuesday: Free Consultation
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 sm:pr-36 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-white/65">
          <p>
            &copy; 2026 Zelasta Skin and Hair Clinic. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/#services" className="hover:text-white transition-colors">
              Services
            </Link>
            <Link href="/#concerns" className="hover:text-white transition-colors">
              Concerns
            </Link>
            <Link href="/#reviews" className="hover:text-white transition-colors">
              Reviews
            </Link>
          </div>
          <p>
            Design and Developed by{" "}
            <a
              href="https://www.edonesolution.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F2C7D0] hover:text-white underline underline-offset-4 transition-colors font-medium"
            >
              Edone Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
