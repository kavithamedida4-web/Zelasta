"use client";

import { useState } from "react";

interface ReviewItem {
  id: string;
  quote: string;
  name: string;
  treatment: string;
}

const reviews: ReviewItem[] = [
  {
    id: "ananya",
    quote:
      "My hair thinning slowed down within just three GFC & QR678 sessions at Zelasta. Dr. Siddiqui explained every step clearly, and my hair feels healthier and fuller than it has in years.",
    name: "Ananya R.",
    treatment: "GFC & QR678 Hair Therapy",
  },
  {
    id: "meera",
    quote:
      "I struggled with stubborn pigmentation and acne marks for ages. After Carbon Laser and chemical peel sessions at Zelasta, my skin looks visibly clearer and brighter.",
    name: "Meera K.",
    treatment: "Carbon Laser & Peels",
  },
  {
    id: "priya",
    quote:
      "The Hydrafacial and IV Gluta Drip gave my skin an instant, natural glow right before my sister’s wedding. It is a very hygienic clinic in Tolichowki with genuinely doctor-led care.",
    name: "Priya S.",
    treatment: "Hydrafacial & Glow",
  },
  {
    id: "rohan",
    quote:
      "I visited Dr. M.M.A. Siddiqui for hair fall and anti-dandruff care. With 30+ years of experience, his diagnosis was spot-on and my hair density has improved steadily.",
    name: "Rohan V.",
    treatment: "Hair Clinic Protocol",
  },
  {
    id: "kavya",
    quote:
      "Choosing Fractional CO2 Laser for my old acne scars was the best decision. Dr. Siddiqui tailored the settings for my sensitive skin, and my skin texture is noticeably smoother.",
    name: "Kavya M.",
    treatment: "Acne & Scar Revision",
  },
  {
    id: "divya",
    quote:
      "I booked a free Tuesday consultation at Zelasta and felt completely at ease. They offer honest advice for both skin and hair care with transparent pricing.",
    name: "Divya N.",
    treatment: "Skin & Hair Consultation",
  },
];

function ReviewCard({
  review,
  className = "",
}: {
  review: ReviewItem;
  className?: string;
}) {
  return (
    <article
      className={`bg-white rounded-2xl p-6 sm:p-7 border border-[#E8DCDD] shadow-[0_8px_24px_rgba(51,26,40,0.05)] flex flex-col justify-between min-h-[250px] ${className}`}
    >
      <div>
        {/* Top Row: 5 Stars + Verified Badge */}
        <div className="flex items-center justify-between gap-2 mb-5">
          <div
            className="flex items-center gap-0.5 text-[#D89B2B]"
            aria-label="5 out of 5 stars"
          >
            {[0, 1, 2, 3, 4].map((star) => (
              <svg
                key={star}
                className="w-4 h-4 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
              </svg>
            ))}
          </div>

          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF3F2] border border-[#E8DCDD] text-[#5B2340] text-[10px] tracking-[0.08em] uppercase font-semibold">
            <svg
              className="w-3 h-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            VERIFIED
          </span>
        </div>

        {/* Quote */}
        <p className="text-[13.5px] leading-[1.7] text-[#4A3842]">
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>

      {/* Reviewer Footer */}
      <div className="mt-6 pt-4 border-t border-[#F2E6E8] flex items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-[#331A28]">
          {review.name}
        </span>
        <span className="text-[11px] text-[#7A636E]">{review.treatment}</span>
      </div>
    </article>
  );
}

export default function ReviewsSection() {
  const [startIndex, setStartIndex] = useState(0);

  const visibleReviews = [0, 1, 2].map(
    (offset) => reviews[(startIndex + offset) % reviews.length]
  );

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section
      id="reviews"
      className="w-full bg-[#FAF3F2] py-16 sm:py-20 border-t border-[#E8DCDD]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#EFE1E4] text-[#5B2340] text-[10.5px] tracking-[0.16em] uppercase font-semibold mb-4">
            CLIENT REVIEWS
          </span>

          <h2 className="font-serif text-[34px] sm:text-[44px] leading-[1.15] text-[#331A28] font-normal">
            What Our Clients{" "}
            <span className="text-[#5B2340]">Say</span>
          </h2>

          <p className="mt-3 text-[13.5px] sm:text-[14px] text-[#6A5760] leading-relaxed max-w-xl mx-auto">
            Read real feedback from women &amp; men who trust Zelasta Skin and
            Hair Clinic in Tolichowki, Hyderabad.
          </p>
        </div>

        {/* Carousel Row */}
        <div className="relative flex items-center">
          {/* Left Arrow (Desktop) */}
          <button
            type="button"
            aria-label="Previous reviews"
            onClick={handlePrev}
            className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#E8DCDD] text-[#331A28] hover:bg-[#5B2340] hover:text-white hover:border-[#5B2340] shadow-md transition-colors shrink-0 -mr-5 z-20 cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          {/* Mobile Horizontal Scroll Carousel */}
          <div className="flex md:hidden w-full overflow-x-auto snap-x snap-mandatory gap-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {reviews.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                className="shrink-0 w-[85%] sm:w-[68%] snap-start"
              />
            ))}
          </div>

          {/* Desktop 3 Review Cards */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 w-full">
            {visibleReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          {/* Right Arrow (Desktop) */}
          <button
            type="button"
            aria-label="Next reviews"
            onClick={handleNext}
            className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#E8DCDD] text-[#331A28] hover:bg-[#5B2340] hover:text-white hover:border-[#5B2340] shadow-md transition-colors shrink-0 -ml-5 z-20 cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Mobile Swipe Hint */}
        <p className="mt-4 text-center text-[11px] tracking-[0.12em] uppercase text-[#7A636E] md:hidden">
          Swipe to read more reviews &rarr;
        </p>
      </div>
    </section>
  );
}
