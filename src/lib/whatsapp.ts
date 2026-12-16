export const CLINIC_WHATSAPP_NUMBER = "919177787141";

interface WhatsAppBookingDetails {
  visitMode: "clinic" | "video";
  name: string;
  phone: string;
  treatment: string;
  preferredDay: string;
  serviceArea?: "skin" | "hair";
  notes?: string;
}

export function buildClinicWhatsAppUrl(details: WhatsAppBookingDetails): string {
  const lines = [
    "Hello Zelasta Skin & Hair Clinic, I would like to book a consultation:",
    `• Name: ${details.name.trim()}`,
    `• Phone: +91 ${details.phone.trim()}`,
    `• Mode: ${
      details.visitMode === "clinic"
        ? "Visit Tolichowki Clinic"
        : "Video Consultation"
    }`,
    details.serviceArea
      ? `• Category: ${details.serviceArea === "hair" ? "Hair Care" : "Skin Care"}`
      : null,
    `• Treatment: ${details.treatment}`,
    `• Preferred Day: ${details.preferredDay}`,
    details.notes?.trim() ? `• Notes: ${details.notes.trim()}` : null,
  ].filter(Boolean);

  return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export function redirectToClinicWhatsApp(details: WhatsAppBookingDetails): string {
  const url = buildClinicWhatsAppUrl(details);
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (!opened) {
    window.location.href = url;
  }
  return url;
}
