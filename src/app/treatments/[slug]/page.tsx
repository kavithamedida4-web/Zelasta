import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import TreatmentDetailBody from "@/components/TreatmentDetailBody";
import { getTreatmentBySlug, treatments } from "@/data/treatments";

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) {
    return { title: "Treatment Not Found | Zelasta Skin and Hair Clinic" };
  }
  return {
    title: `${treatment.name} | Zelasta Skin and Hair Clinic`,
    description: treatment.description,
  };
}

async function TreatmentDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) notFound();

  const titleWords = treatment.name.trim().split(/\s+/);
  const splitIndex = Math.ceil(titleWords.length / 2);
  const primaryTitlePart =
    titleWords.length > 1
      ? titleWords.slice(0, splitIndex).join(" ")
      : treatment.name;
  const goldTitlePart =
    titleWords.length > 1 ? titleWords.slice(splitIndex).join(" ") : "";

  return (
    <main className="flex-1">
      {/* Starting Hero Section for Each Service (Special Editorial Mosaic Layout) */}
      <section className="relative w-full bg-[#FAF3F2] text-[#331A28] overflow-hidden py-6 sm:py-14 lg:py-20 border-b border-[#E8DCDD]">
        {/* Soft Radial Glow & Flowing Organic Ribbon Lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(239,225,228,0.9),transparent_62%)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 600"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-55 text-[#DFC8CD]"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-80 420 C 180 300, 360 540, 680 360 C 980 190, 1180 460, 1520 260"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M-40 480 C 260 440, 420 220, 740 320 C 1060 420, 1240 160, 1500 210"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>

        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Breadcrumb */}
          <nav className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.14em] uppercase text-[#7A636E] mb-3 sm:mb-6">
            <Link href="/" className="hover:text-[#5B2340] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span>{treatment.category} Clinic</span>
            <span>/</span>
            <span className="text-[#331A28] font-semibold">
              {treatment.name}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
            {/* Left Hero Info */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white border border-[#E5D3B8] shadow-xs mb-3 sm:mb-5">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#B5822A]" />
                <span className="text-[9.5px] sm:text-[10.5px] tracking-[0.14em] sm:tracking-[0.16em] uppercase font-semibold text-[#5B2340]">
                  {treatment.offerBadge}
                </span>
              </div>

              <h1 className="font-serif text-[32px] sm:text-[52px] lg:text-[58px] leading-[1.06] font-normal text-[#3B182B]">
                {primaryTitlePart}
                {goldTitlePart && (
                  <>
                    {" "}
                    <span className="text-[#B5822A]">{goldTitlePart}</span>
                  </>
                )}
              </h1>

              <p className="mt-2 sm:mt-3.5 text-[13.5px] sm:text-[17px] leading-[1.55] sm:leading-[1.65] text-[#6A5760] max-w-lg">
                {treatment.tagline}
              </p>

              {/* Pill CTA + Doctor Trust Note */}
              <div className="mt-5 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#3B182B] hover:bg-[#5B2340] text-white text-[11px] sm:text-[11.5px] tracking-[0.12em] uppercase font-semibold pl-5 sm:pl-6 pr-2 py-2 sm:py-2.5 shadow-md transition-colors"
                >
                  <span>BOOK CONSULTATION</span>
                  <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-[#3B182B] flex items-center justify-center">
                    <svg
                      className="w-3.5 h-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </span>
                </a>

                <div className="flex items-center gap-2 text-[11.5px] sm:text-[12.5px] text-[#5C4A53]">
                  <span className="w-2 h-2 rounded-full bg-[#5B2340]/60 shrink-0" />
                  <span>
                    Led by{" "}
                    <strong className="font-semibold text-[#331A28]">
                      MD Dermatologists
                    </strong>{" "}
                    at Zelasta Clinic
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Staggered Multi-Tile Mosaic Portrait + Floating Rating Pill */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[300px] sm:max-w-[430px] lg:max-w-[490px]">
                {/* Subtle Decorative Halo Ring */}
                <div
                  aria-hidden="true"
                  className="absolute inset-5 sm:inset-6 rounded-full border border-[#DFC8CD]/80 pointer-events-none"
                />

                <svg
                  viewBox="0 0 480 460"
                  className="relative z-10 w-full h-auto drop-shadow-[0_14px_34px_rgba(51,26,40,0.12)]"
                  role="img"
                  aria-label={treatment.name}
                >
                  <defs>
                    <clipPath id="service-mosaic-clip">
                      {/* Left column */}
                      <rect x="48" y="88" width="84" height="84" rx="14" />
                      <rect x="12" y="182" width="120" height="120" rx="16" />
                      <rect x="52" y="312" width="80" height="76" rx="14" />
                      {/* Center column */}
                      <rect x="142" y="16" width="180" height="156" rx="18" />
                      <rect x="142" y="182" width="180" height="120" rx="16" />
                      <rect x="142" y="312" width="180" height="132" rx="18" />
                      {/* Right column */}
                      <rect x="332" y="96" width="136" height="148" rx="18" />
                      <rect x="332" y="254" width="116" height="142" rx="18" />
                    </clipPath>
                  </defs>
                  <image
                    href={treatment.image}
                    x="0"
                    y="0"
                    width="480"
                    height="460"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#service-mosaic-clip)"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Aligned 2-Column Service Detail Body */}
      <TreatmentDetailBody treatment={treatment} />

      {/* Private Consultation & Clinic Map Side-by-Side */}
      <ContactSection treatmentName={treatment.name} />
    </main>
  );
}

export default function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <Suspense
        fallback={
          <div className="flex-1 bg-[#FAF3F2] min-h-[520px] flex items-center justify-center text-[#5B2340] text-sm">
            Loading treatment details...
          </div>
        }
      >
        <TreatmentDetailContent params={params} />
      </Suspense>
      <Footer />
    </div>
  );
}
