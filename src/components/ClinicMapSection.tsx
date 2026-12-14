export default function ClinicMapSection() {
  return (
    <section
      id="location"
      className="w-full bg-[#FAF3F2] py-16 sm:py-20 border-t border-[#E8DCDD]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Clinic Location Details */}
          <div className="lg:col-span-4 rounded-3xl bg-white border border-[#E8DCDD] p-7 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A636E] font-medium mb-2">
                VISIT OUR CLINIC
              </p>
              <h2 className="font-serif text-[30px] sm:text-[34px] leading-tight text-[#331A28] font-normal">
                Find <span className="italic text-[#5B2340]">Zelasta</span> in
                Hyderabad
              </h2>

              <div className="mt-6 space-y-4 text-[13.5px] text-[#4A3842]">
                <div>
                  <p className="text-[10.5px] tracking-[0.16em] uppercase text-[#7D3C5C] font-semibold mb-1">
                    ADDRESS
                  </p>
                  <p className="leading-relaxed">
                    Liberty Plaza, 3rd Floor, 307, Tolichowki, Hyderabad
                    <br />
                    (Beside Sri Chaitanya Academy)
                  </p>
                </div>

                <div>
                  <p className="text-[10.5px] tracking-[0.16em] uppercase text-[#7D3C5C] font-semibold mb-1">
                    CLINIC PHONE
                  </p>
                  <a
                    href="tel:+919177787141"
                    className="font-semibold text-[#331A28] hover:text-[#5B2340] transition-colors"
                  >
                    +91 91777 87141
                  </a>
                </div>

                <div>
                  <p className="text-[10.5px] tracking-[0.16em] uppercase text-[#7D3C5C] font-semibold mb-1">
                    SPECIAL OFFER
                  </p>
                  <p className="inline-block px-3 py-1 rounded-full bg-[#FAF3F2] border border-[#E8DCDD] text-[#5B2340] text-[11.5px] font-semibold">
                    Every Tuesday: Free Consultation
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="https://www.google.com/maps/search/?api=1&query=ZELASTA+SKIN+%26+HAIR+CLINIC+Tolichowki+Hyderabad"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full rounded-full bg-[#5B2340] hover:bg-[#491b33] text-white text-[11px] tracking-[0.14em] uppercase font-semibold py-3.5 transition-colors"
              >
                GET GOOGLE MAPS DIRECTIONS &rarr;
              </a>
            </div>
          </div>

          {/* Right Embedded Google Map */}
          <div className="lg:col-span-8 relative min-h-[340px] sm:min-h-[420px] rounded-3xl overflow-hidden border border-[#E8DCDD] shadow-sm bg-white">
            <iframe
              title="Zelasta Skin and Hair Clinic Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.1465416527967!2d78.4045268751652!3d17.404753683485378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9791dc7aa88b%3A0x49a19595c61b0fe8!2sZELASTA%20SKIN%20%26%20HAIR%20CLINIC!5e0!3m2!1sen!2sin!4v1797076674169!5m2!1sen!2sin"
              className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
