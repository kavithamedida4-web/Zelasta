export interface BlogPost {
  slug: string;
  title: string;
  category: "SKIN" | "HAIR";
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  image: string;
  relatedTreatmentSlug: string;
  relatedTreatmentName: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "personalized-acne-scar-treatment-tolichowki-hyderabad",
    title: "Personalized Acne & Scar Treatment Plans in Tolichowki, Hyderabad",
    category: "SKIN",
    date: "12/04/2026",
    readTime: "4 min read",
    author: "Zelasta Dermatology Team (MBBS, MD, DDVL)",
    excerpt:
      "Why combining clarifying chemical peels with Fractional CO2 Laser delivers smoother, clearer skin without irritating sensitive Indian skin tones.",
    image: "/images/offer-brightening.jpg",
    relatedTreatmentSlug: "acne-scar",
    relatedTreatmentName: "Acne Scar",
    sections: [
      {
        heading: "Why One-Size-Fits-All Acne Creams Fall Short",
        body: "Active breakouts and post-acne pitted scars require two distinct medical phases. First, inflammation and excess sebum must be calmed with targeted medical peels and barrier-safe home care. Only once active acne is controlled should collagen remodeling begin.",
      },
      {
        heading: "Fractional CO2 Laser & Customized Peels",
        body: "At Zelasta Skin and Hair Clinic in Tolichowki, every acne scar plan is tailored by our dermatologists based on scar depth (ice-pick, boxcar, or rolling) and your skin tone, ensuring safe resurfacing and steady texture improvement.",
      },
    ],
  },
  {
    slug: "gfc-vs-exosomes-hair-restoration-guide",
    title: "GFC vs Exosomes Hair Therapy: Which Restores Density Faster?",
    category: "HAIR",
    date: "12/03/2026",
    readTime: "5 min read",
    author: "Zelasta Dermatology Team (MBBS, MD, DDVL)",
    excerpt:
      "A clear clinical comparison of Growth Factor Concentrate (GFC), Exosomes Hair, and QR678 protocols for thinning hair and pattern shedding.",
    image: "/images/offer-hair-prp.jpg",
    relatedTreatmentSlug: "gfc",
    relatedTreatmentName: "Growth Factor Concentrate (GFC)",
    sections: [
      {
        heading: "How GFC Therapy Reactivates Hair Follicles",
        body: "Growth Factor Concentrate (GFC) uses purified growth factors derived from your own blood without red blood cell debris, reducing scalp discomfort while delivering concentrated regenerative signals directly to thinning roots.",
      },
      {
        heading: "When Exosomes or QR678 Are Recommended",
        body: "For stubborn pattern thinning or post-stress shedding, Exosomes Hair or QR678 Therapy can be paired with medical scalp care to calm micro-inflammation and thicken miniaturized strands over progressive sessions.",
      },
    ],
  },
  {
    slug: "hydrafacial-vs-carbon-laser-pre-event-glow",
    title: "HydraFacial vs Carbon Laser: Choosing Your Pre-Event Glow",
    category: "SKIN",
    date: "12/02/2026",
    readTime: "3 min read",
    author: "Zelasta Dermatology Team (MBBS, MD, DDVL)",
    excerpt:
      "Both treatments offer zero downtime—discover whether deep hydration with HydraFacial or pore-tightening Carbon Laser suits your skin best.",
    image: "/images/offer-facials.jpg",
    relatedTreatmentSlug: "hydra-facials-and-all",
    relatedTreatmentName: "Hydra Facials",
    sections: [
      {
        heading: "Pick HydraFacial for Dehydrated or Sensitive Skin",
        body: "HydraFacial uses gentle vortex suction to clear congested pores while infusing hyaluronic acid and peptides—leaving skin plump, calm, and dewy immediately after a 45-minute session.",
      },
      {
        heading: "Pick Carbon Laser for Oil Control & Enlarged Pores",
        body: "If your main concern is excess shine, blackheads, or uneven surface tone, the Carbon Laser peel refines pore appearance and brightens dull skin with zero recovery time.",
      },
    ],
  },
  {
    slug: "qr678-and-hair-transplant-guide-hyderabad",
    title: "Hair Transplant & QR678 Therapy: Complete Clinical Guide",
    category: "HAIR",
    date: "11/28/2026",
    readTime: "6 min read",
    author: "Zelasta Dermatology Team (MBBS, MD, DDVL)",
    excerpt:
      "When non-surgical therapies like QR678 are enough, and what to expect when planning a Hair Transplant with 20% OFF Hair Services.",
    image: "/images/promo-haircare.jpg",
    relatedTreatmentSlug: "hair-transplantation",
    relatedTreatmentName: "Hair Transplantation",
    sections: [
      {
        heading: "Medical Regrowth vs Surgical Restoration",
        body: "Early thinning responds very well to QR678 Therapy, GFC, and Anti-Dandruff scalp protocols. When hairline recession leaves areas without active follicles, FUE Hair Transplant restores permanent, natural density.",
      },
      {
        heading: "Transparent Planning at Zelasta Tolichowki",
        body: "Our dermatology specialists evaluate donor density and hairline symmetry first so you can plan your hair restoration with confidence.",
      },
    ],
  },
  {
    slug: "hifu-and-threadlift-non-surgical-facelift",
    title: "HIFU & Thread Lift: Non-Surgical Jawline & Skin Tightening",
    category: "SKIN",
    date: "11/22/2026",
    readTime: "4 min read",
    author: "Zelasta Dermatology Team (MBBS, MD, DDVL)",
    excerpt:
      "How focused ultrasound (HIFU) and absorbable threads lift sagging contours and define the jawline without surgery.",
    image: "/images/zelasta-laser-hero-desktop.jpg",
    relatedTreatmentSlug: "skin-tightening-treatment",
    relatedTreatmentName: "Skin Tightening Treatment",
    sections: [
      {
        heading: "Deep Collagen Lifting Without Incisions",
        body: "HIFU targets the foundational SMAS layer beneath the skin to stimulate fresh collagen, tightening cheeks, brows, and the lower jawline naturally over 6 to 12 weeks.",
      },
      {
        heading: "Combining Double Chin Reduction & Thread Lift",
        body: "For patients seeking sharper lower-face definition, our dermatologists often pair HIFU or Double Chin Reduction with subtle absorbable threads for balanced, natural results.",
      },
    ],
  },
  {
    slug: "iv-gluta-drip-and-chemical-peels-brightening",
    title: "IV Gluta Drip & Chemical Peels for Safe Skin Brightening",
    category: "SKIN",
    date: "11/18/2026",
    readTime: "4 min read",
    author: "Zelasta Dermatology Team (MBBS, MD, DDVL)",
    excerpt:
      "Why doctor-monitored antioxidant drips and customized medical peels fade stubborn tan and dullness safely.",
    image: "/images/promo-skincare.jpg",
    relatedTreatmentSlug: "iv-drips",
    relatedTreatmentName: "IV Drips",
    sections: [
      {
        heading: "Targeting Surface & Internal Radiance",
        body: "Medical chemical peels gently lift sun-damaged surface cells while IV Gluta Drip delivers master antioxidants under sterile clinical supervision to support even skin tone.",
      },
      {
        heading: "Personalized Protocols for Indian Skin",
        body: "Every peel concentration and IV schedule at Zelasta is selected by an M.D. dermatologist to avoid barrier irritation or rebound pigmentation.",
      },
    ],
  },
  {
    slug: "anti-dandruff-and-hair-growth-basic-care",
    title: "Solving Stubborn Dandruff & Early Hair Fall at the Root",
    category: "HAIR",
    date: "11/12/2026",
    readTime: "3 min read",
    author: "Zelasta Dermatology Team (MBBS, MD, DDVL)",
    excerpt:
      "Why treating scalp inflammation and buildup with Anti-Dandruff Therapy is the essential first step before hair regrowth.",
    image: "/images/offer-hair-prp.jpg",
    relatedTreatmentSlug: "hair-treatment",
    relatedTreatmentName: "Hair Treatment",
    sections: [
      {
        heading: "Healthy Scalp, Stronger Roots",
        body: "Chronic dandruff and seborrheic buildup inflame hair follicles and worsen shedding. Medical scalp exfoliation clears congestion so follicles can absorb growth serums effectively.",
      },
      {
        heading: "Building Your Hair Care Plan",
        body: "Visit Zelasta Skin and Hair Clinic in Tolichowki for a personalized consultation to pair Anti-Dandruff Therapy with Hair Growth Basic or GFC.",
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
