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
        <path d="M14 2v6h6" />
        <path d="M16 13H8M16 17H8M10 9H8" />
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
    <section className="w-full bg-white py-16 sm:py-20 border-t border-[#E8DCDD]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-10">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A636E] font-medium mb-2">
            CREDENTIALS
          </p>
          <h2 className="font-serif text-[32px] sm:text-[40px] leading-[1.15] text-[#331A28] font-normal">
            Why clients trust{" "}
            <span className="italic text-[#5B2340]">Zelasta</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {credentials.map((item) => (
            <div
              key={item.title}
              className="rounded-xl bg-[#FAF3F2] border border-[#E8DCDD] p-5 sm:p-6 text-center flex flex-col items-center"
            >
              <span className="w-11 h-11 rounded-full bg-[#EFE1E4] text-[#5B2340] flex items-center justify-center mb-4">
                {item.icon}
              </span>
              <h3 className="text-[13px] font-semibold text-[#331A28] leading-snug">
                {item.title}
              </h3>
              <p className="mt-2 text-[12px] leading-relaxed text-[#6A5760]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
