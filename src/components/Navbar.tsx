"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AppointmentModal from "@/components/AppointmentModal";
import {
  getTreatmentsByCategory,
  type Treatment,
  type TreatmentCategory,
} from "@/data/treatments";

const categories: TreatmentCategory[] = ["Skin", "Hair"];

function groupTreatments(items: Treatment[]) {
  const map = new Map<string, Treatment[]>();
  for (const item of items) {
    const existing = map.get(item.group) ?? [];
    existing.push(item);
    map.set(item.group, existing);
  }
  return Array.from(map.entries());
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState<TreatmentCategory | null>(
    null
  );
  const [hoveredTreatment, setHoveredTreatment] = useState<Treatment | null>(
    null
  );

  const activeItems = openCategory ? getTreatmentsByCategory(openCategory) : [];
  const groupedItems = groupTreatments(activeItems);
  const spotlight =
    hoveredTreatment && hoveredTreatment.category === openCategory
      ? hoveredTreatment
      : activeItems[0];

  return (
    <header
      className="w-full sticky top-0 z-50 bg-[#3B182B] border-b border-[#5B2340]"
      onMouseLeave={() => setOpenCategory(null)}
    >
      <nav className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex items-center justify-between gap-4">
        {/* Left: Zelasta SKIN & HAIR CLINIC */}
        <Link href="/" className="flex flex-col leading-none group shrink-0">
          <span className="font-serif text-[28px] sm:text-[32px] tracking-[-0.02em] text-white font-normal">
            Zelasta
          </span>
          <span className="text-[9px] sm:text-[10px] tracking-[0.26em] text-[#E6C8D0] uppercase mt-1 pl-0.5 font-medium">
            SKIN &amp; HAIR CLINIC
          </span>
        </Link>

        {/* Center: Skin & Hair Mega-Menu Triggers */}
        <ul className="hidden lg:flex items-center gap-8">
          {categories.map((cat) => {
            const isOpen = openCategory === cat;
            return (
              <li
                key={cat}
                onMouseEnter={() => {
                  setOpenCategory(cat);
                  setHoveredTreatment(null);
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setOpenCategory((prev) => (prev === cat ? null : cat));
                    setHoveredTreatment(null);
                  }}
                  className={`inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap py-1.5 transition-colors cursor-pointer ${
                    isOpen
                      ? "text-[#F2C7D0]"
                      : "text-white/95 hover:text-[#F2C7D0]"
                  }`}
                >
                  <span>{cat}</span>
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#F2C7D0]" : ""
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
                </button>
              </li>
            );
          })}
          <li onMouseEnter={() => setOpenCategory(null)}>
            <Link
              href="/blog"
              className="inline-flex items-center text-[13px] font-medium whitespace-nowrap py-1.5 text-white/95 hover:text-[#F2C7D0] transition-colors"
            >
              Blog
            </Link>
          </li>
        </ul>

        {/* Right: Schedule Appointment Outlined Pill + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setAppointmentOpen(true)}
            className="hidden sm:inline-flex items-center justify-center rounded-full border border-white/55 hover:border-[#FAF3F2] hover:bg-[#FAF3F2] text-white hover:text-[#3B182B] text-[11px] tracking-[0.14em] uppercase font-medium px-6 py-2.5 transition-all whitespace-nowrap cursor-pointer"
          >
            SCHEDULE AN APPOINTMENT
          </button>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-full bg-white/10 text-white border border-white/20 cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {mobileOpen ? (
                <>
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </>
              ) : (
                <>
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Desktop Mega-Menu */}
      {openCategory && spotlight && (
        <div className="hidden lg:block absolute left-0 right-0 top-full px-6 lg:px-10 pt-2 z-50">
          <div
            className={`mx-auto max-h-[calc(100vh-104px)] overflow-y-auto rounded-2xl shadow-[0_24px_56px_rgba(24,8,16,0.34)] border border-[#E8DCDD] grid grid-cols-12 bg-[#FAF3F2] ${
              openCategory === "Skin" ? "max-w-[1300px]" : "max-w-[960px]"
            }`}
          >
            {/* Left Grouped Services List */}
            <div
              className={`p-6 bg-[#FAF3F2] ${
                openCategory === "Skin" ? "col-span-7" : "col-span-4"
              }`}
            >
              {openCategory === "Skin" ? (
                <div className="grid grid-cols-4 gap-x-5">
                  {/* Cols 1-2: Skin Treatment (20 items balanced in 2 columns of 10) */}
                  <div className="col-span-2">
                    <p className="text-[10px] tracking-[0.16em] uppercase text-[#7D3C5C] font-semibold mb-2">
                      SKIN TREATMENT
                    </p>
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-0.5">
                      {activeItems
                        .filter((item) => item.group === "Skin Treatment")
                        .map((item) => {
                          const isActive = spotlight.slug === item.slug;
                          return (
                            <li key={item.slug}>
                              <Link
                                href={`/treatments/${item.slug}`}
                                onMouseEnter={() => setHoveredTreatment(item)}
                                onClick={() => setOpenCategory(null)}
                                className={`flex items-center justify-between text-[12px] leading-snug py-0.5 transition-colors ${
                                  isActive
                                    ? "text-[#5B2340] font-semibold"
                                    : "text-[#4A3842] hover:text-[#5B2340]"
                                }`}
                              >
                                <span className="truncate">{item.name}</span>
                                {isActive && (
                                  <span aria-hidden="true" className="text-xs ml-1">
                                    &rarr;
                                  </span>
                                )}
                              </Link>
                            </li>
                          );
                        })}
                    </ul>
                  </div>

                  {/* Col 3: Acne, Scars & Marks + Medi Facial */}
                  <div className="space-y-4">
                    {(["Acne, Scars & Marks", "Medi Facial Treatments"] as const).map(
                      (grp) => (
                        <div key={grp}>
                          <p className="text-[10px] tracking-[0.16em] uppercase text-[#7D3C5C] font-semibold mb-2">
                            {grp}
                          </p>
                          <ul className="space-y-0.5">
                            {activeItems
                              .filter((item) => item.group === grp)
                              .map((item) => {
                                const isActive = spotlight.slug === item.slug;
                                return (
                                  <li key={item.slug}>
                                    <Link
                                      href={`/treatments/${item.slug}`}
                                      onMouseEnter={() =>
                                        setHoveredTreatment(item)
                                      }
                                      onClick={() => setOpenCategory(null)}
                                      className={`flex items-center justify-between text-[12px] leading-snug py-0.5 transition-colors ${
                                        isActive
                                          ? "text-[#5B2340] font-semibold"
                                          : "text-[#4A3842] hover:text-[#5B2340]"
                                      }`}
                                    >
                                      <span>{item.name}</span>
                                      {isActive && (
                                        <span
                                          aria-hidden="true"
                                          className="text-xs ml-1"
                                        >
                                          &rarr;
                                        </span>
                                      )}
                                    </Link>
                                  </li>
                                );
                              })}
                          </ul>
                        </div>
                      )
                    )}
                  </div>

                  {/* Col 4: Rejuvenation & Glow + Other Treatments */}
                  <div className="space-y-4">
                    {(["Rejuvenation & Glow", "Other Treatments"] as const).map(
                      (grp) => (
                        <div key={grp}>
                          <p className="text-[10px] tracking-[0.16em] uppercase text-[#7D3C5C] font-semibold mb-2">
                            {grp}
                          </p>
                          <ul className="space-y-0.5">
                            {activeItems
                              .filter((item) => item.group === grp)
                              .map((item) => {
                                const isActive = spotlight.slug === item.slug;
                                return (
                                  <li key={item.slug}>
                                    <Link
                                      href={`/treatments/${item.slug}`}
                                      onMouseEnter={() =>
                                        setHoveredTreatment(item)
                                      }
                                      onClick={() => setOpenCategory(null)}
                                      className={`flex items-center justify-between text-[12px] leading-snug py-0.5 transition-colors ${
                                        isActive
                                          ? "text-[#5B2340] font-semibold"
                                          : "text-[#4A3842] hover:text-[#5B2340]"
                                      }`}
                                    >
                                      <span>{item.name}</span>
                                      {isActive && (
                                        <span
                                          aria-hidden="true"
                                          className="text-xs ml-1"
                                        >
                                          &rarr;
                                        </span>
                                      )}
                                    </Link>
                                  </li>
                                );
                              })}
                          </ul>
                        </div>
                      )
                    )}
                  </div>
                </div>
              ) : (
                <div>
                  {groupedItems.map(([groupName, items]) => (
                    <div key={groupName}>
                      <p className="text-[10px] tracking-[0.16em] uppercase text-[#7D3C5C] font-semibold mb-2">
                        {groupName}
                      </p>
                      <ul className="space-y-1">
                        {items.map((item) => {
                          const isActive = spotlight.slug === item.slug;
                          return (
                            <li key={item.slug}>
                              <Link
                                href={`/treatments/${item.slug}`}
                                onMouseEnter={() => setHoveredTreatment(item)}
                                onClick={() => setOpenCategory(null)}
                                className={`flex items-center justify-between text-[12.5px] leading-snug py-0.5 transition-colors ${
                                  isActive
                                    ? "text-[#5B2340] font-semibold"
                                    : "text-[#4A3842] hover:text-[#5B2340]"
                                }`}
                              >
                                <span>{item.name}</span>
                                {isActive && (
                                  <span
                                    aria-hidden="true"
                                    className="text-xs ml-1"
                                  >
                                    &rarr;
                                  </span>
                                )}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Center Spotlight Preview Card */}
            <div
              className={`p-6 bg-white border-l border-[#E8DCDD] flex flex-col justify-start gap-4 ${
                openCategory === "Skin" ? "col-span-3" : "col-span-5"
              }`}
            >
              <div className="flex gap-3.5 items-start">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-[#E8DCDD]">
                  <Image
                    src={spotlight.image}
                    alt={spotlight.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-[9px] tracking-[0.18em] uppercase text-[#7D3C5C] font-semibold">
                    FEATURED TREATMENT
                  </p>
                  <h3 className="mt-1 font-serif text-[18px] leading-tight text-[#331A28]">
                    {spotlight.name}
                  </h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#6A5760] line-clamp-2">
                    {spotlight.tagline}
                  </p>
                </div>
              </div>

              <ul className="space-y-1.5 text-[11.5px] text-[#4A3842]">
                {spotlight.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="text-[#7D3C5C] text-xs mt-0.5">&#10022;</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex items-center gap-3">
                <Link
                  href={`/treatments/${spotlight.slug}`}
                  onClick={() => setOpenCategory(null)}
                  className="inline-flex items-center justify-center bg-[#5B2340] hover:bg-[#491b33] text-white text-[10px] tracking-[0.12em] uppercase font-semibold px-5 py-2.5 rounded-full transition-colors"
                >
                  LEARN MORE
                </Link>
                <span className="text-[10px] tracking-[0.1em] uppercase text-[#7A636E] font-medium">
                  {spotlight.sessionTime}
                </span>
              </div>
            </div>

            {/* Right Quick Actions Panel */}
            <div
              className={`p-6 bg-[#3B182B] text-white flex flex-col justify-start gap-6 ${
                openCategory === "Skin" ? "col-span-2" : "col-span-3"
              }`}
            >
              <div>
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#F2C7D0] font-semibold mb-4">
                  QUICK ACTIONS
                </p>
                <ul className="space-y-3 text-[12px]">
                  <li>
                    <Link
                      href="/#services"
                      onClick={() => setOpenCategory(null)}
                      className="flex items-center justify-between text-white/90 hover:text-[#F2C7D0]"
                    >
                      <span>All {activeItems.length} treatments</span>
                      <span>&rarr;</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#doctors"
                      onClick={() => setOpenCategory(null)}
                      className="flex items-center justify-between text-white/90 hover:text-[#F2C7D0]"
                    >
                      <span>Meet Dr. Siddiqui</span>
                      <span>&rarr;</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#reviews"
                      onClick={() => setOpenCategory(null)}
                      className="flex items-center justify-between text-white/90 hover:text-[#F2C7D0]"
                    >
                      <span>Patient reviews</span>
                      <span>&rarr;</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#concerns"
                      onClick={() => setOpenCategory(null)}
                      className="flex items-center justify-between text-white/90 hover:text-[#F2C7D0]"
                    >
                      <span>Explore concerns</span>
                      <span>&rarr;</span>
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-white/15">
                <p className="text-[10px] text-[#F2C7D0] mb-2">
                  Every Tuesday Free Consult
                </p>
                <Link
                  href="/contact"
                  onClick={() => setOpenCategory(null)}
                  className="block text-center bg-[#5B2340] hover:bg-[#6E2D4F] text-white text-[10px] tracking-[0.12em] uppercase font-semibold py-2 rounded-md transition-colors"
                >
                  CALL CLINIC
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mx-4 mb-3 rounded-2xl bg-white shadow-xl border border-[#E8DCDD] p-4 max-h-[75vh] overflow-y-auto">
          {categories.map((cat) => (
            <div key={cat} className="mb-4 last:mb-0">
              <p className="text-[11px] tracking-[0.16em] uppercase font-semibold text-[#5B2340] px-2 mb-1.5">
                {cat} Services
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                {getTreatmentsByCategory(cat).map((item) => (
                  <Link
                    key={item.slug}
                    href={`/treatments/${item.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="px-2.5 py-2 rounded-lg text-[13px] text-[#3B2531] hover:bg-[#FAF3F2] hover:text-[#5B2340]"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div className="pt-3 mt-3 border-t border-[#E8DCDD] space-y-2">
            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className="block px-2.5 py-2 rounded-lg text-[13px] font-semibold text-[#5B2340] hover:bg-[#FAF3F2]"
            >
              News &amp; Blogs &rarr;
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setAppointmentOpen(true);
              }}
              className="w-full rounded-full bg-[#5B2340] text-white text-[11px] tracking-[0.12em] uppercase font-semibold py-2.5 cursor-pointer"
            >
              SCHEDULE AN APPOINTMENT
            </button>
          </div>
        </div>
      )}

      <AppointmentModal
        open={appointmentOpen}
        onClose={() => setAppointmentOpen(false)}
      />
    </header>
  );
}
