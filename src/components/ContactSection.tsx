"use client";

import { useState } from "react";
import { treatments } from "@/data/treatments";
import {
  buildClinicWhatsAppUrl,
  redirectToClinicWhatsApp,
} from "@/lib/whatsapp";

export default function ContactSection({
  treatmentName,
}: {
  treatmentName?: string;
}) {
  const initialArea: "skin" | "hair" =
    treatmentName &&
    treatments.find((t) => t.name === treatmentName)?.category === "Hair"
      ? "hair"
      : "skin";

  const [visitMode, setVisitMode] = useState<"clinic" | "video">("clinic");
  const [serviceArea, setServiceArea] = useState<"skin" | "hair">(initialArea);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedTreatment, setSelectedTreatment] = useState(
    treatmentName ?? ""
  );
  const [preferredDay, setPreferredDay] = useState("Tolichowki — Weekday");
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const filteredTreatments = treatments.filter((t) =>
    serviceArea === "hair" ? t.category === "Hair" : t.category === "Skin"
  );

  const handleAreaChange = (area: "skin" | "hair") => {
    setServiceArea(area);
    setSelectedTreatment("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !selectedTreatment) return;
    redirectToClinicWhatsApp({
      visitMode,
      name,
      phone,
      treatment: selectedTreatment,
      preferredDay,
      serviceArea,
      notes,
    });
    setSubmitted(true);
  };

  const whatsappUrl =
    submitted && name.trim() && phone.trim() && selectedTreatment
      ? buildClinicWhatsAppUrl({
          visitMode,
          name,
          phone,
          treatment: selectedTreatment,
          preferredDay,
          serviceArea,
          notes,
        })
      : "";

  return (
    <section
      id="contact"
      className="w-full bg-white text-[#331A28] py-16 sm:py-20 border-t border-[#E8DCDD]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-[10.5px] tracking-[0.22em] uppercase text-[#5B2340] font-semibold">
            VISIT OR BOOK ONLINE
          </p>
          <h2 className="mt-2 font-serif text-[34px] sm:text-[44px] leading-[1.15] font-normal text-[#3B182B]">
            {treatmentName ? (
              <>
                Ready to start{" "}
                <span className="text-[#B5822A]">{treatmentName}</span>?
              </>
            ) : (
              <>
                Visit Zelasta or{" "}
                <span className="text-[#B5822A]">Book Your Slot</span>
              </>
            )}
          </h2>
          <p className="mt-3 text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#6A5760]">
            Meet our dermatology specialists at Liberty Plaza, Tolichowki, or
            request a callback within minutes.
          </p>
        </div>

        {/* Side-by-Side: Left Full Google Map | Right Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Full-Height Google Map */}
          <div className="lg:col-span-6 min-h-[340px] sm:min-h-[420px] rounded-3xl overflow-hidden border border-[#E8DCDD] bg-[#FAF3F2] shadow-sm">
            <iframe
              title="Zelasta Skin and Hair Clinic Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.1465416527967!2d78.4045268751652!3d17.404753683485378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9791dc7aa88b%3A0x49a19595c61b0fe8!2sZELASTA%20SKIN%20%26%20HAIR%20CLINIC!5e0!3m2!1sen!2sin!4v1797076674169!5m2!1sen!2sin"
              className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          {/* Right Column: Request Your Private Slot Card */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-3xl bg-[#FAF3F2] border border-[#E8DCDD] p-6 sm:p-8 text-[#331A28] shadow-sm flex flex-col justify-between">
              <h3 className="font-serif text-[24px] text-[#331A28] font-normal">
                Request your private slot
              </h3>

              {/* Visit vs Video Toggle */}
              <div className="mt-4 grid grid-cols-2 rounded-full bg-[#EDE0E2] p-1">
                <button
                  type="button"
                  onClick={() => setVisitMode("clinic")}
                  className={`py-2 rounded-full text-[12px] font-medium transition-all cursor-pointer ${
                    visitMode === "clinic"
                      ? "bg-[#3B182B] text-white shadow-sm"
                      : "text-[#5C4A53] hover:text-[#331A28]"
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
                      : "text-[#5C4A53] hover:text-[#331A28]"
                  }`}
                >
                  Video consultation
                </button>
              </div>

              {submitted ? (
                <div className="mt-5 rounded-2xl bg-white border border-[#E8DCDD] p-6 text-center">
                  <span className="inline-flex w-10 h-10 rounded-full bg-[#5B2340] text-white items-center justify-center mb-3">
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
                  <p className="font-serif text-[20px] text-[#331A28]">
                    Callback Requested, {name}!
                  </p>
                  <p className="mt-1.5 text-[13px] text-[#6A5760]">
                    We will call{" "}
                    <span className="font-semibold text-[#331A28]">
                      +91 {phone}
                    </span>{" "}
                    within 5 minutes for{" "}
                    <span className="font-semibold text-[#5B2340]">
                      {selectedTreatment}
                    </span>{" "}
                    ({visitMode === "clinic" ? "Tolichowki Clinic" : "Video"}).
                  </p>
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-[12px] font-semibold px-5 py-2.5 transition-colors"
                    >
                      Send Details on WhatsApp
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-[11px] tracking-[0.12em] uppercase font-semibold text-[#5B2340] underline cursor-pointer"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                  <input
                    type="text"
                    required
                    placeholder="Your Name*"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-[#D9C5C8] focus:border-[#5B2340] px-3.5 py-2.5 text-[13px] text-[#331A28] outline-none bg-white"
                  />

                  <div className="flex items-center rounded-lg border border-[#E8DCDD] focus-within:border-[#5B2340] overflow-hidden bg-white">
                    <span className="px-3.5 py-2.5 text-[13px] font-medium text-[#5C4A53] bg-[#F2E7E9] border-r border-[#E8DCDD]">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile number*"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-[13px] text-[#331A28] outline-none bg-white"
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
                            : "text-[#5C4A53] hover:text-[#331A28]"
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
                            : "text-[#5C4A53] hover:text-[#331A28]"
                        }`}
                      >
                        Hair Care
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <select
                      required
                      value={selectedTreatment}
                      onChange={(e) => setSelectedTreatment(e.target.value)}
                      className="w-full rounded-lg border border-[#E8DCDD] focus:border-[#5B2340] px-3 py-2.5 text-[13px] text-[#331A28] outline-none bg-white"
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
                      className="w-full rounded-lg border border-[#E8DCDD] focus:border-[#5B2340] px-3 py-2.5 text-[13px] text-[#331A28] outline-none bg-white"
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
                      className="w-full rounded-lg border border-[#E8DCDD] focus:border-[#5B2340] px-3.5 py-2 text-[12.5px] text-[#331A28] outline-none bg-white"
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
                    className="w-full bg-[#5B2340] hover:bg-[#491b33] text-white text-[11px] tracking-[0.14em] uppercase font-semibold py-3.5 rounded-full shadow-md transition-colors cursor-pointer"
                  >
                    REQUEST A CALL BACK
                  </button>

                  <p className="text-center text-[11.5px] font-medium text-[#331A28]">
                    &#10003; 5 minutes call back. Guaranteed.
                  </p>

                  <p className="text-[10px] leading-relaxed text-[#7A636E]">
                    By submitting, I authorize Zelasta Skin and Hair Clinic to
                    call, SMS, or WhatsApp me about my enquiry.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
