export function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hi Zelasta Skin & Hair Clinic, I would like to book a consultation."
  );

  return (
    <a
      href={`https://wa.me/919177787141?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Zelasta Clinic on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white p-3.5 sm:px-4 sm:py-3 shadow-[0_10px_28px_rgba(37,211,102,0.38)] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6 shrink-0"
        aria-hidden="true"
      >
        <path d="M12.04 2C6.51 2 2.02 6.48 2.02 12.01c0 1.76.46 3.49 1.33 5.01L2 22l5.12-1.34a9.97 9.97 0 0 0 4.92 1.29h.01c5.53 0 10.02-4.48 10.02-10.01C22.07 6.48 17.57 2 12.04 2Zm5.82 14.17c-.25.7-1.45 1.33-2 1.42-.51.08-1.15.11-1.86-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .39.01.56.01.18 0 .42-.07.66.5.25.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.65-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.02.97.3.15.49.22.56.34.08.13.08.73-.17 1.43Z" />
      </svg>
      <span className="hidden sm:inline text-sm font-semibold tracking-wide">
        WhatsApp
      </span>
    </a>
  );
}
