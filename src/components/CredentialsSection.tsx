const credentials = [
  {
    title: "M.D. Dermatologists",
    description:
      "Every treatment led by Dr. M.M.A. Siddiqui (MBBS, DDVL, DNB).",
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
        <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
        <circle cx="20" cy="10" r="2" />
      </svg>
    ),
  },
  {
    title: "FDA-approved technology",
    description:
      "Lasers, HIFU, and GFC/PRP systems from globally certified makers.",
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Sterile protocols",
    description: "Single-use consumables and medical-grade clinic hygiene.",
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
  {
    title: "Written treatment plan",
    description: "Sessions, timeline and clear price agreed before you start.",
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    title: "Consent-first",
    description: "No photos or records shared without written consent.",
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    title: "30+ years experience",
    description:
      "Trusted Skin & Hair care in Tolichowki with Free Tuesday Consults.",
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
  },
];

export default function CredentialsSection() {
  return (
    <section className="w-full bg-[#FAF3F2] py-16 sm:py-24 border-t border-[#E8DCDD]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-12 h-[1px] bg-[#E8DCDD]" />
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#EFE1E4] text-[#5B2340] text-[10.5px] tracking-[0.16em] uppercase font-semibold">
              OUR COMMITMENT
            </span>
            <span className="w-12 h-[1px] bg-[#E8DCDD]" />
          </div>
          <h2 className="font-serif text-[34px] sm:text-[44px] leading-[1.15] text-[#331A28] font-normal">
            Why clients trust{" "}
            <span className="text-[#5B2340]">Zelasta</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 items-stretch">
          {credentials.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl bg-white border border-[#E8DCDD] hover:border-[#C9A8AF] p-5 text-center flex flex-col items-center justify-between shadow-[0_8px_24px_rgba(51,26,40,0.05)] hover:shadow-[0_12px_28px_rgba(51,26,40,0.09)] transition-all duration-300"
            >
              <div className="flex flex-col items-center">
                <span className="w-12 h-12 rounded-full bg-[#EFE1E4] text-[#5B2340] group-hover:bg-[#5B2340] group-hover:text-white flex items-center justify-center mb-4 transition-colors duration-300">
                  {item.icon}
                </span>
                <h3 className="text-[13.5px] font-semibold text-[#331A28] leading-snug min-h-[36px] flex items-center justify-center">
                  {item.title}
                </h3>
                <p className="mt-2 text-[12px] leading-relaxed text-[#6A5760]">
                  {item.description}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="mt-5 w-8 h-[1.5px] bg-[#7D3C5C]/60"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
