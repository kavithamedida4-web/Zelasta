"use client";

import { useState } from "react";
import Link from "next/link";
import { treatments } from "@/data/treatments";
import {
  buildClinicWhatsAppUrl,
  redirectToClinicWhatsApp,
} from "@/lib/whatsapp";

export default function ConsultationBookingSection() {
  const [visitMode, setVisitMode] = useState<"clinic" | "video">("clinic");
  const [serviceArea, setServiceArea] = useState<"skin" | "hair">("skin");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [treatment, setTreatment] = useState("");
  const [preferredDay, setPreferredDay] = useState("Tolichowki — Weekday");
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const filteredTreatments = treatments.filter((t) =>
    serviceArea === "hair" ? t.category === "Hair" : t.category === "Skin"
  );

  const handleAreaChange = (area: "skin" | "hair") => {
    setServiceArea(area);
    setTreatment("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !treatment) return;
    redirectToClinicWhatsApp({
      visitMode,
      name,
      phone,
      treatment,
      preferredDay,
      serviceArea,
      notes,
    });
    setSubmitted(true);
  };

  const whatsappUrl =
    submitted && name.trim() && phone.trim() && treatment
      ? buildClinicWhatsAppUrl({
          visitMode,
          name,
          phone,
          treatment,
          preferredDay,
          serviceArea,
          notes,
        })
      : "";

  const resetForm = () => {
    setSubmitted(false);
    setName("");
    setPhone("");
    setTreatment("");
    setNotes("");
    setShowNotes(false);
  };

  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Breadcrumb + Page Intro */}
        <div className="mb-8 sm:mb-10 text-center max-w-2xl mx-auto">
          <nav className="flex items-center justify-center gap-2 text-[11px] tracking-[0.14em] uppercase text-[#7A636E] mb-3">
            <Link href="/" className="hover:text-[#5B2340] transition-colors">
              Home
            </Link>
            <span>&rsaquo;</span>
            <span className="text-[#5B2340] font-semibold">
              Contact &amp; Appointment
            </span>
          </nav>

          <h1 className="font-serif text-[34px] sm:text-[46px] leading-[1.12] font-normal text-[#3B182B]">
            Schedule an{" "}
            <span className="text-[#B5822A]">Appointment</span>
          </h1>
          <p className="mt-2.5 text-[13.5px] sm:text-[14.5px] text-[#6A5760] leading-relaxed">
            Book an in-clinic visit or video consultation with our MD
            dermatologists at Liberty Plaza, Tolichowki, Hyderabad.
          </p>
        </div>

        {/* Two-Column Standalone Consultation Card */}
        <div className="w-full rounded-3xl overflow-hidden shadow-[0_22px_56px_rgba(32,12,24,0.14)] border border-[#E5D3B8] grid grid-cols-1 md:grid-cols-12">
          {/* Left Column: Zelasta Concierge */}
          <div className="md:col-span-5 bg-[#3B182B] text-white p-7 sm:p-9 lg:p-10 flex flex-col justify-between gap-8">
            <div>
              <p className="text-[10.5px] tracking-[0.2em] uppercase text-[#F5C45E] font-semibold">
                ZELASTA CONCIERGE
              </p>
              <h2 className="mt-2 font-serif text-[28px] sm:text-[32px] leading-[1.15] font-normal text-white">
                Book a private consultation
              </h2>

              <ul className="mt-6 space-y-3.5 text-[12.5px] leading-relaxed text-white/85">
                {[
                  "No-obligation consultation. You decide after you see your plan.",
                  "Senior MD Dermatologists see you personally.",
                  "Same-week clinic & video appointments available at Tolichowki.",
                  "Your details stay private and are never shared.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-4 h-4 rounded-full border border-[#F5C45E]/60 text-[#F5C45E] flex items-center justify-center shrink-0">
                      <svg
                        className="w-2.5 h-2.5"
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
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.18em] uppercase text-[#F5C45E] font-semibold mb-3">
                PREFER TO TALK NOW?
              </p>
              <div className="space-y-2.5">
                <a
                  href="https://wa.me/919177787141"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 w-full rounded-lg border border-white/20 hover:border-[#F5C45E]/60 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-[12.5px] text-white transition-colors"
                >
                  <span className="text-[#F5C45E]">&#9993;</span>
                  <span>WhatsApp Tolichowki Clinic</span>
                </a>

                <a
                  href="tel:+919177787141"
                  className="flex items-center gap-3 w-full rounded-lg border border-white/20 hover:border-[#F5C45E]/60 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-[12.5px] text-white transition-colors"
                >
                  <svg
                    className="w-3.5 h-3.5 text-[#F5C45E] shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>Call +91 91777 87141</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Your Details Form */}
          <div className="md:col-span-7 bg-[#FAF3F2] p-7 sm:p-9 lg:p-10 text-[#3B182B]">
            <h3 className="font-serif text-[24px] text-[#3B182B] font-normal">
              Your details
            </h3>

            {/* Visit vs Video Toggle */}
            <div className="mt-4 grid grid-cols-2 rounded-full bg-[#EDE0E2] p-1">
              <button
                type="button"
                onClick={() => setVisitMode("clinic")}
                className={`py-2 rounded-full text-[12px] font-medium transition-all cursor-pointer ${
                  visitMode === "clinic"
                    ? "bg-[#3B182B] text-white shadow-sm"
                    : "text-[#5C4A53] hover:text-[#3B182B]"
                }`}
              >
                Visit a clinic
              </button>
              <button
                type="button"
                onClick={() => setVisitMode("video")}
                className={`py-2 rounded-full text-[12px] font-medium transition-all cursor-pointer ${
                  visitMode === "video"
                    ? "bg-[#3B182B] text-white shadow-sm"
                    : "text-[#5C4A53] hover:text-[#3B182B]"
                }`}
              >
                Video consultation
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-2xl bg-white border border-[#E8DCDD] p-6 text-center">
                <span className="inline-flex w-11 h-11 rounded-full bg-[#5B2340] border border-[#D4A446]/50 text-[#F5C45E] items-center justify-center mb-3">
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m5 12 5 5L20 7" />
                  </svg>
                </span>
                <h4 className="font-serif text-[22px] text-[#3B182B]">
                  Slot Requested, {name}!
                </h4>
                <p className="mt-1.5 text-[13px] text-[#6A5760] leading-relaxed">
                  Our Tolichowki clinic team will call{" "}
                  <span className="font-semibold text-[#3B182B]">
                    +91 {phone}
                  </span>{" "}
                  within 5 minutes to confirm your{" "}
                  <span className="font-semibold text-[#5B2340]">
                    {treatment}
                  </span>{" "}
                  ({visitMode === "clinic" ? "In-Clinic" : "Video"}) slot for{" "}
                  {preferredDay}.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-[#25D366] hover:bg-[#1EBE5D] text-white text-[11px] tracking-[0.1em] uppercase font-semibold px-6 py-2.5 rounded-full transition-colors"
                    >
                      Open WhatsApp
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center justify-center bg-[#5B2340] hover:bg-[#491b33] text-white text-[11px] tracking-[0.12em] uppercase font-semibold px-7 py-2.5 rounded-full cursor-pointer"
                  >
                    Book Another Slot
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                <div className="rounded-2xl bg-white border border-[#E8DCDD] p-4 sm:p-5 space-y-3.5">
                  <input
                    type="text"
                    required
                    placeholder="Your Name*"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-[#D9C5C8] focus:border-[#5B2340] px-3.5 py-2.5 text-[13px] text-[#3B182B] outline-none bg-white"
                  />

                  <div className="flex items-center rounded-lg border border-[#E8DCDD] focus-within:border-[#5B2340] overflow-hidden bg-[#FAF7F7]">
                    <span className="px-3.5 py-2.5 text-[13px] font-medium text-[#5C4A53] bg-[#F2E7E9] border-r border-[#E8DCDD]">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile number*"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-[13px] text-[#3B182B] outline-none bg-white"
                    />
                  </div>

                  {/* Two Buttons: Skin Care vs Hair Care */}
                  <div>
                    <p className="text-[11px] tracking-[0.1em] uppercase text-[#6A5760] font-semibold mb-1.5">
                      Select Clinic Department
                    </p>
                    <div className="grid grid-cols-2 rounded-full bg-[#EDE0E2] p-1">
                      <button
                        type="button"
                        onClick={() => handleAreaChange("skin")}
                        className={`py-2 rounded-full text-[12px] font-medium transition-all cursor-pointer ${
                          serviceArea === "skin"
                            ? "bg-[#5B2340] text-white shadow-sm"
                            : "text-[#5C4A53] hover:text-[#3B182B]"
                        }`}
                      >
                        Skin Care
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAreaChange("hair")}
                        className={`py-2 rounded-full text-[12px] font-medium transition-all cursor-pointer ${
                          serviceArea === "hair"
                            ? "bg-[#5B2340] text-white shadow-sm"
                            : "text-[#5C4A53] hover:text-[#3B182B]"
                        }`}
                      >
                        Hair Care
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <select
                      required
                      value={treatment}
                      onChange={(e) => setTreatment(e.target.value)}
                      className="w-full rounded-lg border border-[#E8DCDD] focus:border-[#5B2340] px-3 py-2.5 text-[13px] text-[#3B182B] outline-none bg-white"
                    >
                      <option value="" disabled>
                        {serviceArea === "hair"
                          ? "Select Hair Treatment"
                          : "Select Skin Treatment"}
                      </option>
                      {filteredTreatments.map((t) => (
                        <option key={t.slug} value={t.name}>
                          {t.name}
                        </option>
                      ))}
                    </select>

                    <select
                      value={preferredDay}
                      onChange={(e) => setPreferredDay(e.target.value)}
                      className="w-full rounded-lg border border-[#E8DCDD] focus:border-[#5B2340] px-3 py-2.5 text-[13px] text-[#3B182B] outline-none bg-white"
                    >
                      <option value="Tolichowki — Weekday">
                        Tolichowki — Weekday
                      </option>
                      <option value="Tolichowki — Weekend">
                        Tolichowki — Weekend
                      </option>
                      <option value="Video Consultation">
                        Video Consultation
                      </option>
                    </select>
                  </div>

                  {showNotes ? (
                    <input
                      type="text"
                      placeholder="Preferred time or skin/hair concern note"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-lg border border-[#E8DCDD] focus:border-[#5B2340] px-3.5 py-2 text-[12.5px] text-[#3B182B] outline-none bg-white"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowNotes(true)}
                      className="text-[12px] text-[#5B2340] underline underline-offset-4 hover:text-[#3B182B] cursor-pointer"
                    >
                      + Add preferred date, time or doctor
                    </button>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-[#5B2340] hover:bg-[#491b33] border border-[#D4A446]/55 text-white text-[11px] tracking-[0.14em] uppercase font-semibold py-3.5 rounded-full shadow-md transition-colors cursor-pointer"
                  >
                    REQUEST MY SLOT
                  </button>

                  <p className="text-center text-[11.5px] font-medium text-[#3B182B]">
                    &#10003; 5 minutes call back. Guaranteed.
                  </p>

                  <p className="text-[10px] leading-relaxed text-[#7A636E]">
                    By submitting, I authorize Zelasta Skin and Hair Clinic to
                    call, SMS, or WhatsApp me about my enquiry.
                  </p>
                </div>

                <p className="text-[10.5px] leading-relaxed text-[#7A636E] flex items-start gap-2 pt-1">
                  <span aria-hidden="true">&#128274;</span>
                  <span>
                    Every consultation is confidential. Photographs are taken
                    only with written consent and are never published without
                    your approval.
                  </span>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
