"use client";

import { useState } from "react";
import { treatments } from "@/data/treatments";

export default function TreatmentBookingForm({
  defaultTreatment,
}: {
  defaultTreatment: string;
}) {
  const [phone, setPhone] = useState("");
  const [selectedTreatment, setSelectedTreatment] = useState(defaultTreatment);
  const [preferredDay, setPreferredDay] = useState("Tuesday (Free Consult)");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="rounded-2xl bg-[#FAF3F2] border border-[#E8DCDD] p-6 sm:p-7 shadow-[0_18px_44px_rgba(24,8,16,0.28)] text-[#331A28]">
      <p className="text-[10px] tracking-[0.2em] uppercase text-[#7D3C5C] font-semibold">
        PRIVATE CLINIC APPOINTMENT
      </p>
      <h2 className="mt-1 font-serif text-[24px] leading-snug text-[#331A28]">
        Book Your Consultation
      </h2>
      <p className="mt-1 text-[12px] text-[#6A5760]">
        With Dr. M.M.A. Siddiqui &bull; Liberty Plaza, Tolichowki
      </p>

      {submitted ? (
        <div className="mt-5 rounded-xl bg-white border border-[#E8DCDD] p-5 text-center">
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
          <p className="font-serif text-[19px] text-[#331A28]">
            Request Received
          </p>
          <p className="mt-1 text-[12.5px] text-[#6A5760]">
            Our clinic desk will call{" "}
            <span className="font-semibold text-[#331A28]">+91 {phone}</span>{" "}
            shortly for{" "}
            <span className="font-semibold text-[#5B2340]">
              {selectedTreatment}
            </span>
            .
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 text-[11px] tracking-[0.12em] uppercase font-semibold text-[#5B2340] underline cursor-pointer"
          >
            Book another slot
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          <div>
            <label className="block text-[10.5px] tracking-[0.12em] uppercase text-[#6A5760] font-medium mb-1">
              Mobile Number
            </label>
            <div className="flex items-center rounded-lg bg-white border border-[#DFCFD2] overflow-hidden focus-within:border-[#5B2340]">
              <span className="px-3 py-2.5 text-[13px] font-medium text-[#5C4A53] bg-[#F7EFF0] border-r border-[#DFCFD2]">
                +91
              </span>
              <input
                type="tel"
                required
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2.5 text-[13px] text-[#331A28] outline-none bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10.5px] tracking-[0.12em] uppercase text-[#6A5760] font-medium mb-1">
              Selected Service
            </label>
            <select
              value={selectedTreatment}
              onChange={(e) => setSelectedTreatment(e.target.value)}
              className="w-full rounded-lg bg-white border border-[#DFCFD2] px-3 py-2.5 text-[13px] text-[#331A28] outline-none focus:border-[#5B2340]"
            >
              {treatments.map((t) => (
                <option key={t.slug} value={t.name}>
                  {t.name} ({t.category})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10.5px] tracking-[0.12em] uppercase text-[#6A5760] font-medium mb-1">
              Preferred Day
            </label>
            <select
              value={preferredDay}
              onChange={(e) => setPreferredDay(e.target.value)}
              className="w-full rounded-lg bg-white border border-[#DFCFD2] px-3 py-2.5 text-[13px] text-[#331A28] outline-none focus:border-[#5B2340]"
            >
              <option value="Tuesday (Free Consult)">
                Tuesday (Free Consultation)
              </option>
              <option value="Weekday (Mon–Fri)">Weekday (Mon–Fri)</option>
              <option value="Weekend (Sat–Sun)">Weekend (Sat–Sun)</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-[#5B2340] hover:bg-[#491b33] text-white text-[11px] tracking-[0.14em] uppercase font-semibold py-3.5 rounded-full shadow-md transition-colors cursor-pointer"
          >
            REQUEST CALLBACK
          </button>

          <p className="text-center text-[11px] text-[#7A636E]">
            Or call directly:{" "}
            <a
              href="tel:+919177787141"
              className="font-semibold text-[#5B2340] hover:underline"
            >
              +91 91777 87141
            </a>
          </p>
        </form>
      )}
    </div>
  );
}
