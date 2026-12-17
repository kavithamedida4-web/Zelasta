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
  overviewImages?: [string, string];
  overviewImagePositions?: [string, string];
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
    overviewImages?: [string, string];
    overviewImagePositions?: [string, string];
  }
): Treatment {
  return {
    slug,
    name,
    category,
    group,
    tagline,
    description: `${name} at Zelasta Skin and Hair Clinic is planned and supervised by experienced MD dermatologists for safe, personalized ${category.toLowerCase()} results in Tolichowki, Hyderabad.`,
    highlights: [
      `Doctor-supervised ${name} protocol`,
      "Tailored for both women and men",
      "Transparent pricing & guided aftercare",
    ],
    sessionTime: options?.sessionTime ?? "30–45 mins",
    downtime: options?.downtime ?? "Minimal to None",
    comfort: options?.comfort ?? "Comfortable & Guided",
    offerBadge:
      options?.offerBadge ??
      (category === "Hair"
        ? "20% OFF Hair Services • Doctor-Led Care"
        : "30% OFF Skin Services • Doctor-Led Care"),
    image,
    overviewImages: options?.overviewImages,
    overviewImagePositions: options?.overviewImagePositions,
  };
}

export const treatments: Treatment[] = [
  // ================= 1. HAIR TREATMENT =================
  createTreatment(
    "hair-transplantation",
    "Hair Transplantation",
    "Hair",
    "Hair Treatment",
    "Permanent FUE hairline & crown restoration with 20% OFF Hair Services.",
    "/images/service-hair-transplant-men.jpg",
    {
      sessionTime: "Day procedure",
      downtime: "3–5 days recovery",
      comfort: "Local anesthesia",
      offerBadge: "20% OFF Hair Services • Doctor-Led Care",
    }
  ),
  createTreatment(
    "laser-hair-removal",
    "Laser Hair Removal",
    "Hair",
    "Hair Treatment",
    "US-FDA approved diode laser hair reduction for face & body.",
    "/images/service-laser-hair-men.jpg",
    {
      sessionTime: "20–60 mins",
      downtime: "None",
      comfort: "Cooling & Comfortable",
      overviewImages: [
        "/images/overview-laser-hair-removal-1.jpg",
        "/images/overview-laser-hair-removal-2.jpg",
      ],
    }
  ),
  createTreatment(
    "exosomes",
    "Exosomes",
    "Hair",
    "Hair Treatment",
    "Regenerative exosome scalp signaling for stubborn hair thinning.",
    "/images/service-exosomes-hair.jpg",
    {
      overviewImages: [
        "/images/overview-exosomes-hair-1.jpg",
        "/images/overview-exosomes-hair-2.jpg",
      ],
    }
  ),
  createTreatment(
    "hair-treatment",
    "Hair Treatment",
    "Hair",
    "Hair Treatment",
    "Comprehensive medical diagnosis and care for hair fall and scalp health.",
    "/images/service-hair-fall.jpg",
    {
      overviewImages: [
        "/images/overview-hair-treatment-1.jpg",
        "/images/overview-hair-treatment-2.jpg",
      ],
    }
  ),
  createTreatment(
    "alopecia",
    "Alopecia",
    "Hair",
    "Hair Treatment",
    "Targeted dermatological protocols for alopecia areata and patchy hair loss.",
    "/images/service-alopecia.jpg",
    {
      overviewImages: [
        "/images/overview-alopecia-1.jpg",
        "/images/overview-alopecia-2.jpg",
      ],
    }
  ),
  createTreatment(
    "gfc",
    "Growth Factor Concentrate (GFC)",
    "Hair",
    "Hair Treatment",
    "Autologous Growth Factor Concentrate to reactivate dormant follicles.",
    "/images/service-hair-gfc-men.jpg",
    {
      overviewImages: [
        "/images/overview-gfc-1.jpg",
        "/images/overview-gfc-2.jpg",
      ],
    }
  ),
  createTreatment(
    "prp",
    "Platelet-Rich Plasma (PRP)",
    "Hair",
    "Hair Treatment",
    "Platelet-Rich Plasma therapy to strengthen roots and reduce shedding.",
    "/images/offer-hair-prp.jpg",
    {
      overviewImages: [
        "/images/overview-prp-1.jpg",
        "/images/overview-prp-2.jpg",
      ],
      overviewImagePositions: ["40% center", "center center"],
    }
  ),
  createTreatment(
    "qr678",
    "QR678 Hair Regrowth Therapy",
    "Hair",
    "Hair Treatment",
    "Clinically tested biomimetic peptide formula for hair density.",
    "/images/offer-hair-therapy.jpg",
    {
      sessionTime: "20–30 mins",
      downtime: "None",
      comfort: "Virtually painless",
      overviewImages: [
        "/images/overview-qr678-1.jpg",
        "/images/overview-qr678-2.jpg",
      ],
    }
  ),
  createTreatment(
    "hair-fillers",
    "Hair Fillers",
    "Hair",
    "Hair Treatment",
    "Sustained-release peptide & hyaluronic complex for thicker hair strands.",
    "/images/service-hair-transplant-men.jpg",
    {
      overviewImages: [
        "/images/overview-hair-fillers-1.jpg",
        "/images/overview-hair-fillers-2.jpg",
      ],
      overviewImagePositions: ["center center", "65% center"],
    }
  ),

  // ================= 2. SKIN TREATMENT =================
  createTreatment(
    "anti-wrinkle-treatment",
    "Anti-Wrinkle Treatment",
    "Skin",
    "Skin Treatment",
    "Precision smoothing for forehead lines, frown lines & crow's feet.",
    "/images/service-anti-wrinkle.jpg",
    { sessionTime: "15–20 mins", downtime: "None" }
  ),
  createTreatment(
    "baby-glow-treatment",
    "Baby Glow Treatment",
    "Skin",
    "Skin Treatment",
    "Gentle brightening infusion for soft, luminous glass-skin radiance.",
    "/images/service-medi-facial-women.jpg",
    {
      overviewImages: [
        "/images/overview-baby-glow-1.jpg",
        "/images/overview-baby-glow-2.jpg",
      ],
    }
  ),
  createTreatment(
    "anti-aging-treatment",
    "Anti-Aging Treatment",
    "Skin",
    "Skin Treatment",
    "Collagen-restoring protocols for fine lines, firmness & elasticity.",
    "/images/service-anti-aging-treatment.jpg",
    {
      overviewImages: [
        "/images/overview-anti-aging-1.jpg",
        "/images/overview-anti-aging-2.jpg",
      ],
    }
  ),
  createTreatment(
    "dermal-fillers",
    "Dermal Fillers",
    "Skin",
    "Skin Treatment",
    "Hyaluronic acid volume restoration for natural facial balance.",
    "/images/service-dermal-fillers.jpg",
    {
      overviewImages: [
        "/images/overview-dermal-fillers-1.jpg",
        "/images/overview-dermal-fillers-2.jpg",
      ],
    }
  ),
  createTreatment(
    "rejubooster-treatment",
    "Rejubooster Treatment",
    "Skin",
    "Skin Treatment",
    "Intensive skin-revitalizing booster for hydration and barrier repair.",
    "/images/service-medi-facial-women.jpg",
    {
      overviewImages: [
        "/images/overview-rejubooster-1.jpg",
        "/images/overview-rejubooster-2.jpg",
      ],
    }
  ),
  createTreatment(
    "pdrn",
    "PDRN",
    "Skin",
    "Skin Treatment",
    "Polynucleotide cellular repair for resilient, hydrated skin.",
    "/images/offer-facials.jpg",
    {
      overviewImages: [
        "/images/overview-pdrn-1.jpg",
        "/images/service-peels-melasma.jpg",
      ],
    }
  ),
  createTreatment(
    "exosome",
    "Exosome",
    "Skin",
    "Skin Treatment",
    "Next-generation exosome therapy for skin regeneration and calm tone.",
    "/images/service-exosome-skin.jpg",
    {
      overviewImages: [
        "/images/overview-exosome-1.jpg",
        "/images/overview-exosome-2.jpg",
      ],
    }
  ),
  createTreatment(
    "profhilo",
    "Profhilo",
    "Skin",
    "Skin Treatment",
    "Bio-remodeling hyaluronic treatment for deep hydration and skin laxity.",
    "/images/how-results-glow.jpg",
    {
      overviewImages: [
        "/images/overview-profhilo-1.jpg",
        "/images/overview-profhilo-2.jpg",
      ],
    }
  ),
  createTreatment(
    "skin-booster",
    "Skin Booster",
    "Skin",
    "Skin Treatment",
    "Micro-hyaluronic infusions for dewy, plump skin texture.",
    "/images/service-skin-booster.jpg",
    {
      overviewImages: [
        "/images/overview-skin-booster-1.jpg",
        "/images/overview-skin-booster-2.jpg",
      ],
    }
  ),
  createTreatment(
    "collagen-stimulator",
    "Collagen Stimulator",
    "Skin",
    "Skin Treatment",
    "Biostimulatory protocols that rebuild natural dermal collagen.",
    "/images/service-anti-aging-treatment.jpg",
    {
      overviewImages: [
        "/images/overview-collagen-stimulator-1.jpg",
        "/images/overview-collagen-stimulator-2.jpg",
      ],
    }
  ),
  createTreatment(
    "skin-tightening-treatment",
    "Skin Tightening Treatment",
    "Skin",
    "Skin Treatment",
    "Non-surgical lifting and firming for facial and neck contours.",
    "/images/service-skin-tightening.jpg",
    {
      overviewImages: [
        "/images/overview-skin-tightening-1.jpg",
        "/images/service-skin-tightening.jpg",
      ],
    }
  ),
  createTreatment(
    "pigmentation-treatment",
    "Pigmentation Treatment",
    "Skin",
    "Skin Treatment",
    "Targeted laser & peel care for dark spots and uneven tone.",
    "/images/service-pigmentation.jpg",
    {
      overviewImages: [
        "/images/overview-pigmentation-1.jpg",
        "/images/overview-pigmentation-2.jpg",
      ],
    }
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
    "/images/service-laser-men.jpg",
    {
      overviewImages: [
        "/images/overview-tan-removal-1.jpg",
        "/images/overview-tan-removal-2.jpg",
      ],
    }
  ),
  createTreatment(
    "carbon-laser",
    "Carbon Laser",
    "Skin",
    "Skin Treatment",
    "Hollywood Carbon Peel for pore tightening, oil control & instant glow.",
    "/images/offer-brightening.jpg",
    {
      sessionTime: "30 mins",
      downtime: "None",
      overviewImages: [
        "/images/service-laser-men.jpg",
        "/images/service-pico-laser.jpg",
      ],
    }
  ),
  createTreatment(
    "pico-laser",
    "Pico Laser",
    "Skin",
    "Skin Treatment",
    "Picosecond laser pulses for stubborn pigment, melasma & tone clarity.",
    "/images/service-pico-laser.jpg",
    {
      overviewImages: [
        "/images/overview-pico-laser-1.jpg",
        "/images/overview-pico-laser-2.jpg",
      ],
    }
  ),
  createTreatment(
    "laser-toning",
    "Laser Toning",
    "Skin",
    "Skin Treatment",
    "Gentle Q-switched laser toning for brighter, even-toned skin.",
    "/images/service-laser-men.jpg",
    {
      overviewImages: [
        "/images/overview-laser-toning-1.jpg",
        "/images/overview-laser-toning-2.jpg",
      ],
    }
  ),
  createTreatment(
    "melasma",
    "Melasma",
    "Skin",
    "Skin Treatment",
    "Gentle, barrier-safe medical protocols for stubborn melasma patches.",
    "/images/service-melasma.png",
    {
      overviewImages: [
        "/images/overview-melasma-1.jpg",
        "/images/overview-melasma-2.jpg",
      ],
    }
  ),
  createTreatment(
    "dark-circle-treatment",
    "Dark Circle Treatment",
    "Skin",
    "Skin Treatment",
    "Under-eye brightening & hydration care for tired dark circles.",
    "/images/explore-concern-portrait.jpg",
    {
      overviewImages: [
        "/images/overview-dark-circle-1.jpg",
        "/images/overview-dark-circle-2.jpg",
      ],
    }
  ),
  createTreatment(
    "stretch-marks-treatment",
    "Stretch Marks Treatment",
    "Skin",
    "Skin Treatment",
    "Collagen remodeling lasers and MNRF to soften stretch mark texture.",
    "/images/service-stretch-marks.jpg",
    {
      overviewImages: [
        "/images/overview-stretch-marks-1.jpg",
        "/images/overview-stretch-marks-2.jpg",
      ],
    }
  ),

  // ================= 3. ACNE, SCARS & MARKS =================
  createTreatment(
    "subcision",
    "Subcision",
    "Skin",
    "Acne, Scars & Marks",
    "Targeted release of tethered rolling acne scars for smoother skin.",
    "/images/service-subcision.jpg",
    {
      overviewImages: [
        "/images/overview-subcision-1.jpg",
        "/images/overview-subcision-2.jpg",
      ],
    }
  ),
  createTreatment(
    "acne-treatment",
    "Acne Treatment",
    "Skin",
    "Acne, Scars & Marks",
    "Medical-grade protocols to calm active breakouts and excess sebum.",
    "/images/service-peels-melasma.jpg",
    {
      overviewImages: [
        "/images/overview-acne-treatment-1.jpg",
        "/images/overview-acne-treatment-2.jpg",
      ],
    }
  ),
  createTreatment(
    "acne-scar",
    "Acne Scar",
    "Skin",
    "Acne, Scars & Marks",
    "Multi-modality scar revision for smoother texture and clearer skin.",
    "/images/service-acne-scar.jpg",
    {
      overviewImages: [
        "/images/overview-acne-scar-1.jpg",
        "/images/overview-acne-scar-2.jpg",
      ],
    }
  ),
  createTreatment(
    "mnrf",
    "MNRF",
    "Skin",
    "Acne, Scars & Marks",
    "Microneedling Radiofrequency for deep acne scars and pore tightening.",
    "/images/service-acne-mnrf-men.jpg",
    {
      overviewImages: [
        "/images/overview-mnrf-1.jpg",
        "/images/overview-mnrf-2.jpg",
      ],
    }
  ),
  createTreatment(
    "acne-peels",
    "Acne Peels",
    "Skin",
    "Acne, Scars & Marks",
    "Clarifying salicylic & medical peels to unclog pores and fade marks.",
    "/images/service-acne-peels.jpg",
    {
      overviewImages: [
        "/images/overview-acne-peels-1.jpg",
        "/images/overview-acne-peels-2.jpg",
      ],
    }
  ),
  createTreatment(
    "dermapen",
    "Dermapen",
    "Skin",
    "Acne, Scars & Marks",
    "Precision microneedling to stimulate collagen and refine skin texture.",
    "/images/service-acne-mnrf-men.jpg",
    {
      overviewImages: [
        "/images/overview-dermapen-1.jpg",
        "/images/overview-dermapen-2.jpg",
      ],
    }
  ),
  createTreatment(
    "tattoo-removal",
    "Tattoo Removal",
    "Skin",
    "Acne, Scars & Marks",
    "Safe Q-switched laser ink clearance with minimal scarring risk.",
    "/images/service-tattoo-removal.jpg",
    {
      overviewImages: [
        "/images/overview-tattoo-removal-1.jpg",
        "/images/overview-tattoo-removal-2.jpg",
      ],
    }
  ),
  createTreatment(
    "wart-removal",
    "Wart Removal",
    "Skin",
    "Acne, Scars & Marks",
    "Single-session sterile RF & laser removal for warts and skin tags.",
    "/images/service-wart-removal.jpg",
    {
      sessionTime: "15–25 mins",
      overviewImages: [
        "/images/overview-wart-removal-1.jpg",
        "/images/overview-wart-removal-2.jpg",
      ],
    }
  ),

  // ================= 4. REJUVENATION & GLOW =================
  createTreatment(
    "gfc-treatment",
    "GFC Treatment",
    "Skin",
    "Rejuvenation & Glow",
    "Autologous growth factor facial rejuvenation for firmer, glowing skin.",
    "/images/service-gfc-treatment.jpg",
    {
      overviewImages: [
        "/images/overview-gfc-treatment-1.jpg",
        "/images/overview-gfc-treatment-2.jpg",
      ],
    }
  ),
  createTreatment(
    "mesotherapy",
    "Mesotherapy",
    "Skin",
    "Rejuvenation & Glow",
    "Micro-infusions of vitamins, peptides & hyaluronic acid for radiance.",
    "/images/service-mesotherapy.jpg",
    {
      overviewImages: [
        "/images/overview-mesotherapy-1.jpg",
        "/images/overview-mesotherapy-2.jpg",
      ],
    }
  ),
  createTreatment(
    "skin-rejuvenation",
    "Skin Rejuvenation",
    "Skin",
    "Rejuvenation & Glow",
    "Restorative clinical care to refresh dull, sun-stressed skin.",
    "/images/service-skin-rejuvenation.jpg",
    {
      overviewImages: [
        "/images/overview-skin-rejuvenation-1.jpg",
        "/images/overview-skin-rejuvenation-2.jpg",
      ],
    }
  ),
  createTreatment(
    "laser-skin-resurfacing",
    "Laser Skin Resurfacing",
    "Skin",
    "Rejuvenation & Glow",
    "Fractional laser renewal for smoother texture, tone & fine lines.",
    "/images/service-laser-resurfacing.webp",
    {
      overviewImages: [
        "/images/overview-laser-resurfacing-1.jpg",
        "/images/overview-laser-resurfacing-2.jpg",
      ],
    }
  ),
  createTreatment(
    "skin-treatment",
    "Skin Treatment",
    "Skin",
    "Rejuvenation & Glow",
    "Personalized dermatologist-led skin health plans for women and men.",
    "/images/service-skin-treatment.jpg",
    {
      overviewImages: [
        "/images/overview-skin-treatment-1.jpg",
        "/images/overview-skin-treatment-2.jpg",
      ],
    }
  ),
  createTreatment(
    "vampire-facial",
    "Vampire Facial",
    "Skin",
    "Rejuvenation & Glow",
    "Microneedling paired with autologous PRP for youthful skin renewal.",
    "/images/service-vampire-facial.jpg",
    {
      overviewImages: [
        "/images/overview-vampire-facial-1.jpg",
        "/images/overview-vampire-facial-2.jpg",
      ],
    }
  ),

  // ================= 5. MEDI FACIAL TREATMENTS =================
  createTreatment(
    "lumiera-facial",
    "Lumiera Facial",
    "Skin",
    "Medi Facial Treatments",
    "Signature brightening medi-facial for instant luminosity and clarity.",
    "/images/service-lumiera-facial.jpg",
    {
      overviewImages: [
        "/images/overview-lumiera-facial-1.jpg",
        "/images/overview-lumiera-facial-2.jpg",
      ],
    }
  ),
  createTreatment(
    "medi-facial",
    "Medi Facial",
    "Skin",
    "Medi Facial Treatments",
    "Dermatologist-formulated medical facials tailored to your skin type.",
    "/images/offer-facials.jpg",
    {
      overviewImages: [
        "/images/overview-medi-facial-1.jpg",
        "/images/overview-medi-facial-2.jpg",
      ],
    }
  ),
  createTreatment(
    "hydra-facials-and-all",
    "Hydra Facials",
    "Skin",
    "Medi Facial Treatments",
    "Multi-step vortex cleansing, exfoliation & deep hyaluronic hydration.",
    "/images/service-hydra-facial-hero.jpg",
    {
      sessionTime: "45 mins",
      downtime: "None",
      comfort: "Soothing & Painless",
      overviewImages: [
        "/images/overview-hydra-facial-1.jpg",
        "/images/overview-hydra-facial-2.jpg",
      ],
    }
  ),

  // ================= 6. OTHER TREATMENTS =================
  createTreatment(
    "semi-permanent-makeup-treatment",
    "Semi-Permanent Makeup Treatment",
    "Skin",
    "Other Treatments",
    "Natural-looking semi-permanent brow, lip & beauty enhancements.",
    "/images/service-microblading.jpg",
    {
      overviewImages: [
        "/images/overview-semi-permanent-makeup-1.jpg",
        "/images/overview-semi-permanent-makeup-2.jpg",
      ],
    }
  ),
  createTreatment(
    "microblading",
    "Microblading",
    "Skin",
    "Other Treatments",
    "Precision hair-stroke eyebrow shaping for fuller, natural brows.",
    "/images/service-microblading-new.jpg",
    {
      overviewImages: [
        "/images/overview-microblading-1.jpg",
        "/images/overview-microblading-2.jpg",
      ],
    }
  ),
  createTreatment(
    "iv-treatment",
    "IV Treatment",
    "Skin",
    "Other Treatments",
    "Doctor-supervised intravenous wellness and skin radiance infusions.",
    "/images/service-iv-drip-glow.jpg",
    {
      overviewImages: [
        "/images/overview-iv-treatment-1.jpg",
        "/images/overview-iv-treatment-2.jpg",
      ],
    }
  ),
  createTreatment(
    "iv-drips",
    "IV Drips",
    "Skin",
    "Other Treatments",
    "Antioxidant & vitamin IV drips for skin glow and cellular vitality.",
    "/images/service-iv-drip-glow.jpg",
    {
      overviewImages: [
        "/images/overview-iv-drips-1.jpg",
        "/images/overview-iv-drips-2.jpg",
      ],
      overviewImagePositions: ["center 42%", "center 65%"],
    }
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
          "Every protocol is diagnosed and supervised by an experienced MD dermatologist.",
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
        "Customized by an MD dermatologist with guided post-care.",
    },
  ];
}
