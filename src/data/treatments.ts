export type TreatmentCategory = "Skin" | "Hair";

export interface Treatment {
  slug: string;
  name: string;
  category: TreatmentCategory;
  group: string;
  tagline: string;
  description: string;
  highlights: string[];
  sessionTime: string;
  downtime: string;
  comfort: string;
  offerBadge: string;
  image: string;
}

function createTreatment(
  slug: string,
  name: string,
  category: TreatmentCategory,
  group: string,
  tagline: string,
  image: string,
  options?: {
    sessionTime?: string;
    downtime?: string;
    comfort?: string;
    offerBadge?: string;
  }
): Treatment {
  return {
    slug,
    name,
    category,
    group,
    tagline,
    description: `${name} at Zelasta Skin and Hair Clinic is planned and supervised by Dr. M.M.A. Siddiqui (MBBS, DDVL, DNB — 30+ years experience) for safe, personalized ${category.toLowerCase()} results in Tolichowki, Hyderabad.`,
    highlights: [
      `Doctor-supervised ${name} protocol`,
      "Tailored for both women and men",
      "Transparent pricing & guided aftercare",
    ],
    sessionTime: options?.sessionTime ?? "30–45 mins",
    downtime: options?.downtime ?? "Minimal to None",
    comfort: options?.comfort ?? "Comfortable & Guided",
    offerBadge:
      options?.offerBadge ?? "40% OFF All Services • Free Consultation",
    image,
  };
}

export const treatments: Treatment[] = [
  // ================= 1. HAIR TREATMENT =================
  createTreatment(
    "hair-transplantation",
    "Hair Transplantation",
    "Hair",
    "Hair Treatment",
    "Permanent FUE hairline & crown restoration starting at ₹40,000.",
    "/images/service-hair-transplant-men.jpg",
    {
      sessionTime: "Day procedure",
      downtime: "3–5 days recovery",
      comfort: "Local anesthesia",
      offerBadge: "Starting ₹40,000 • Free Tuesday Consult",
    }
  ),
  createTreatment(
    "laser-hair-removal",
    "Laser Hair Removal",
    "Hair",
    "Hair Treatment",
    "US-FDA approved diode laser hair reduction for face & body.",
    "/images/service-laser-hair-men.jpg",
    { sessionTime: "20–60 mins", downtime: "None", comfort: "Cooling & Comfortable" }
  ),
  createTreatment(
    "exosomes",
    "Exosomes",
    "Hair",
    "Hair Treatment",
    "Regenerative exosome scalp signaling for stubborn hair thinning.",
    "/images/zelasta-hair-hero-desktop.jpg"
  ),
  createTreatment(
    "hair-treatment",
    "Hair Treatment",
    "Hair",
    "Hair Treatment",
    "Comprehensive medical diagnosis and care for hair fall and scalp health.",
    "/images/promo-haircare.jpg"
  ),
  createTreatment(
    "alopecia",
    "Alopecia",
    "Hair",
    "Hair Treatment",
    "Targeted dermatological protocols for alopecia areata and patchy hair loss.",
    "/images/service-hair-gfc-men.jpg"
  ),
  createTreatment(
    "gfc",
    "GFC",
    "Hair",
    "Hair Treatment",
    "Autologous Growth Factor Concentrate to reactivate dormant follicles.",
    "/images/service-hair-gfc-men.jpg"
  ),
  createTreatment(
    "prp",
    "PRP",
    "Hair",
    "Hair Treatment",
    "Platelet-Rich Plasma therapy to strengthen roots and reduce shedding.",
    "/images/offer-hair-prp.jpg"
  ),
  createTreatment(
    "qr678",
    "QR678",
    "Hair",
    "Hair Treatment",
    "Clinically tested biomimetic peptide formula for hair density.",
    "/images/offer-hair-therapy.jpg",
    { sessionTime: "20–30 mins", downtime: "None", comfort: "Virtually painless" }
  ),
  createTreatment(
    "hair-fillers",
    "Hair Fillers",
    "Hair",
    "Hair Treatment",
    "Sustained-release peptide & hyaluronic complex for thicker hair strands.",
    "/images/service-hair-transplant-men.jpg"
  ),

  // ================= 2. SKIN TREATMENT =================
  createTreatment(
    "anti-wrinkle-treatment",
    "Anti-Wrinkle Treatment",
    "Skin",
    "Skin Treatment",
    "Precision smoothing for forehead lines, frown lines & crow's feet.",
    "/images/service-anti-aging-men.jpg",
    { sessionTime: "15–20 mins", downtime: "None" }
  ),
  createTreatment(
    "baby-glow-treatment",
    "Baby Glow Treatment",
    "Skin",
    "Skin Treatment",
    "Gentle brightening infusion for soft, luminous glass-skin radiance.",
    "/images/service-medi-facial-women.jpg"
  ),
  createTreatment(
    "anti-aging-treatment",
    "Anti-Aging Treatment",
    "Skin",
    "Skin Treatment",
    "Collagen-restoring protocols for fine lines, firmness & elasticity.",
    "/images/service-anti-aging-treatment.jpg"
  ),
  createTreatment(
    "dermal-fillers",
    "Dermal Fillers",
    "Skin",
    "Skin Treatment",
    "Hyaluronic acid volume restoration for natural facial balance.",
    "/images/zelasta-lifting-hero-desktop.jpg"
  ),
  createTreatment(
    "rejubooster-treatment",
    "Rejubooster Treatment",
    "Skin",
    "Skin Treatment",
    "Intensive skin-revitalizing booster for hydration and barrier repair.",
    "/images/service-medi-facial-women.jpg"
  ),
  createTreatment(
    "pdrn",
    "PDRN",
    "Skin",
    "Skin Treatment",
    "Polynucleotide cellular repair for resilient, hydrated skin.",
    "/images/offer-facials.jpg"
  ),
  createTreatment(
    "exosome",
    "Exosome",
    "Skin",
    "Skin Treatment",
    "Next-generation exosome therapy for skin regeneration and calm tone.",
    "/images/zelasta-lifting-hero-desktop.jpg"
  ),
  createTreatment(
    "profhilo",
    "Profhilo",
    "Skin",
    "Skin Treatment",
    "Bio-remodeling hyaluronic treatment for deep hydration and skin laxity.",
    "/images/how-results-glow.jpg"
  ),
  createTreatment(
    "skin-booster",
    "Skin Booster",
    "Skin",
    "Skin Treatment",
    "Micro-hyaluronic infusions for dewy, plump skin texture.",
    "/images/service-medi-facial-women.jpg"
  ),
  createTreatment(
    "collagen-stimulator",
    "Collagen Stimulator (Collagen)",
    "Skin",
    "Skin Treatment",
    "Biostimulatory protocols that rebuild natural dermal collagen.",
    "/images/service-anti-aging-men.jpg"
  ),
  createTreatment(
    "skin-tightening-treatment",
    "Skin Tightening Treatment",
    "Skin",
    "Skin Treatment",
    "Non-surgical lifting and firming for facial and neck contours.",
    "/images/zelasta-lifting-hero-desktop.jpg"
  ),
  createTreatment(
    "pigmentation-treatment",
    "Pigmentation Treatment",
    "Skin",
    "Skin Treatment",
    "Targeted laser & peel care for dark spots and uneven tone.",
    "/images/service-laser-men.jpg"
  ),
  createTreatment(
    "skin-brightening",
    "Skin Brightening",
    "Skin",
    "Skin Treatment",
    "Dermatologist-led radiance therapy for dull and tired complexions.",
    "/images/service-peels-melasma.jpg"
  ),
  createTreatment(
    "tan-removal",
    "Tan Removal",
    "Skin",
    "Skin Treatment",
    "Safe clinical de-tanning to restore your natural, even skin tone.",
    "/images/service-laser-men.jpg"
  ),
  createTreatment(
    "carbon-laser",
    "Carbon Laser",
    "Skin",
    "Skin Treatment",
    "Hollywood Carbon Peel for pore tightening, oil control & instant glow.",
    "/images/offer-brightening.jpg",
    { sessionTime: "30 mins", downtime: "None" }
  ),
  createTreatment(
    "pico-laser",
    "Pico Laser",
    "Skin",
    "Skin Treatment",
    "Picosecond laser pulses for stubborn pigment, melasma & tone clarity.",
    "/images/zelasta-laser-hero-desktop.jpg"
  ),
  createTreatment(
    "laser-toning",
    "Laser Toning",
    "Skin",
    "Skin Treatment",
    "Gentle Q-switched laser toning for brighter, even-toned skin.",
    "/images/service-laser-men.jpg"
  ),
  createTreatment(
    "melasma",
    "Melasma",
    "Skin",
    "Skin Treatment",
    "Gentle, barrier-safe medical protocols for stubborn melasma patches.",
    "/images/service-peels-melasma.jpg"
  ),
  createTreatment(
    "dark-circle-treatment",
    "Dark Circle Treatment",
    "Skin",
    "Skin Treatment",
    "Under-eye brightening & hydration care for tired dark circles.",
    "/images/explore-concern-portrait.jpg"
  ),
  createTreatment(
    "stretch-marks-treatment",
    "Stretch Marks Treatment",
    "Skin",
    "Skin Treatment",
    "Collagen remodeling lasers and MNRF to soften stretch mark texture.",
    "/images/service-acne-mnrf-men.jpg"
  ),

  // ================= 3. ACNE, SCARS & MARKS =================
  createTreatment(
    "subcision",
    "Subcision",
    "Skin",
    "Acne, Scars & Marks",
    "Targeted release of tethered rolling acne scars for smoother skin.",
    "/images/service-acne-mnrf-men.jpg"
  ),
  createTreatment(
    "acne-treatment",
    "Acne Treatment",
    "Skin",
    "Acne, Scars & Marks",
    "Medical-grade protocols to calm active breakouts and excess sebum.",
    "/images/service-peels-melasma.jpg"
  ),
  createTreatment(
    "acne-scar",
    "Acne Scar",
    "Skin",
    "Acne, Scars & Marks",
    "Multi-modality scar revision for smoother texture and clearer skin.",
    "/images/service-acne-mnrf-men.jpg"
  ),
  createTreatment(
    "mnrf",
    "MNRF",
    "Skin",
    "Acne, Scars & Marks",
    "Microneedling Radiofrequency for deep acne scars and pore tightening.",
    "/images/service-acne-mnrf-men.jpg"
  ),
  createTreatment(
    "acne-peels",
    "Acne Peels",
    "Skin",
    "Acne, Scars & Marks",
    "Clarifying salicylic & medical peels to unclog pores and fade marks.",
    "/images/service-peels-melasma.jpg"
  ),
  createTreatment(
    "dermapen",
    "Dermapen",
    "Skin",
    "Acne, Scars & Marks",
    "Precision microneedling to stimulate collagen and refine skin texture.",
    "/images/service-acne-mnrf-men.jpg"
  ),
  createTreatment(
    "tattoo-removal",
    "Tattoo Removal",
    "Skin",
    "Acne, Scars & Marks",
    "Safe Q-switched laser ink clearance with minimal scarring risk.",
    "/images/service-laser-men.jpg"
  ),
  createTreatment(
    "wart-removal",
    "Wart Removal",
    "Skin",
    "Acne, Scars & Marks",
    "Single-session sterile RF & laser removal for warts and skin tags.",
    "/images/zelasta-laser-hero-desktop.jpg",
    { sessionTime: "15–25 mins" }
  ),

  // ================= 4. REJUVENATION & GLOW =================
  createTreatment(
    "gfc-treatment",
    "GFC Treatment",
    "Skin",
    "Rejuvenation & Glow",
    "Autologous growth factor facial rejuvenation for firmer, glowing skin.",
    "/images/service-medi-facial-women.jpg"
  ),
  createTreatment(
    "mesotherapy",
    "Mesotherapy",
    "Skin",
    "Rejuvenation & Glow",
    "Micro-infusions of vitamins, peptides & hyaluronic acid for radiance.",
    "/images/zelasta-lifting-hero-desktop.jpg"
  ),
  createTreatment(
    "skin-rejuvenation",
    "Skin Rejuvenation",
    "Skin",
    "Rejuvenation & Glow",
    "Restorative clinical care to refresh dull, sun-stressed skin.",
    "/images/service-anti-aging-men.jpg"
  ),
  createTreatment(
    "laser-skin-resurfacing",
    "Laser Skin Resurfacing",
    "Skin",
    "Rejuvenation & Glow",
    "Fractional laser renewal for smoother texture, tone & fine lines.",
    "/images/service-laser-men.jpg"
  ),
  createTreatment(
    "skin-treatment",
    "Skin Treatment",
    "Skin",
    "Rejuvenation & Glow",
    "Personalized dermatologist-led skin health plans for women and men.",
    "/images/how-results-glow.jpg"
  ),
  createTreatment(
    "vampire-facial",
    "Vampire Facial",
    "Skin",
    "Rejuvenation & Glow",
    "Microneedling paired with autologous PRP for youthful skin renewal.",
    "/images/offer-facials.jpg"
  ),

  // ================= 5. MEDI FACIAL TREATMENTS =================
  createTreatment(
    "lumiera-facial",
    "Lumiera Facial",
    "Skin",
    "Medi Facial Treatments",
    "Signature brightening medi-facial for instant luminosity and clarity.",
    "/images/service-medi-facial-women.jpg"
  ),
  createTreatment(
    "medi-facial",
    "Medi Facial",
    "Skin",
    "Medi Facial Treatments",
    "Dermatologist-formulated medical facials tailored to your skin type.",
    "/images/offer-facials.jpg"
  ),
  createTreatment(
    "hydra-facials-and-all",
    "Hydra Facials and All",
    "Skin",
    "Medi Facial Treatments",
    "Multi-step vortex cleansing, exfoliation & deep hyaluronic hydration.",
    "/images/service-medi-facial-women.jpg",
    { sessionTime: "45 mins", downtime: "None", comfort: "Soothing & Painless" }
  ),

  // ================= 6. OTHER TREATMENTS =================
  createTreatment(
    "semi-permanent-makeup-treatment",
    "Semi-Permanent Makeup Treatment",
    "Skin",
    "Other Treatments",
    "Natural-looking semi-permanent brow, lip & beauty enhancements.",
    "/images/service-microblading.jpg"
  ),
  createTreatment(
    "microblading",
    "Microblading",
    "Skin",
    "Other Treatments",
    "Precision hair-stroke eyebrow shaping for fuller, natural brows.",
    "/images/service-microblading.jpg"
  ),
  createTreatment(
    "iv-treatment",
    "IV Treatment",
    "Skin",
    "Other Treatments",
    "Doctor-supervised intravenous wellness and skin radiance infusions.",
    "/images/service-iv-drip-glow.jpg"
  ),
  createTreatment(
    "iv-drips",
    "IV Drips",
    "Skin",
    "Other Treatments",
    "Antioxidant & vitamin IV drips for skin glow and cellular vitality.",
    "/images/service-iv-drip-glow.jpg"
  ),
];

const legacySlugAliases: Record<string, string> = {
  hydrafacial: "hydra-facials-and-all",
  "acne-and-acne-scars": "acne-scar",
  "gfc-therapy": "gfc",
  "hair-transplant": "hair-transplantation",
  "qr678-therapy": "qr678",
  "exosomes-hair": "exosomes",
  "warts-removal": "wart-removal",
  pigmentation: "pigmentation-treatment",
  "chemical-peels": "acne-peels",
  "fractional-co2-laser": "laser-skin-resurfacing",
  hifu: "skin-tightening-treatment",
  "iv-gluta-drip": "iv-drips",
  "anti-dandruff-therapy": "hair-treatment",
};

export function getTreatmentBySlug(slug: string): Treatment | undefined {
  const canonicalSlug = legacySlugAliases[slug] ?? slug;
  return treatments.find((t) => t.slug === canonicalSlug);
}

export function getTreatmentsByCategory(category: TreatmentCategory): Treatment[] {
  return treatments.filter((t) => t.category === category);
}

export interface TreatmentBenefit {
  title: string;
  detail: string;
}

export function getTreatmentBenefits(treatment: Treatment): TreatmentBenefit[] {
  if (treatment.category === "Hair") {
    return [
      {
        title: "Strengthens Hair Follicles",
        detail: `${treatment.name} nourishes weakened roots to visibly reduce daily shedding and breakage.`,
      },
      {
        title: "Boosts Density & Volume",
        detail:
          "Supports thicker, healthier hair growth across progressive clinical sessions.",
      },
      {
        title: "Improves Scalp Health",
        detail:
          "Restores scalp circulation and barrier balance for both men and women.",
      },
      {
        title: "MD Dermatologist Planned",
        detail:
          "Every protocol is diagnosed and supervised by Dr. M.M.A. Siddiqui (30+ yrs experience).",
      },
    ];
  }

  return [
    {
      title: "Visible Clarity & Glow",
      detail: `${treatment.name} targets dullness, uneven tone, and surface texture for smoother, brighter skin.`,
    },
    {
      title: "Safe for Indian Skin Tones",
      detail:
        "Calibrated medical-grade settings protect your skin barrier while delivering clinical precision.",
    },
    {
      title: "Minimal Recovery Time",
      detail: `Quick ${treatment.sessionTime} clinic sessions with ${treatment.downtime.toLowerCase()} downtime.`,
    },
    {
      title: "MD Dermatologist Planned",
      detail:
        "Customized by Dr. M.M.A. Siddiqui (30+ yrs experience) with guided post-care.",
    },
  ];
}
