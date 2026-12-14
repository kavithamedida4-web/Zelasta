import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact & Visit | Zelasta Skin and Hair Clinic",
  description:
    "Book a private consultation with Dr. M.M.A. Siddiqui or visit Zelasta Skin and Hair Clinic at Liberty Plaza, Tolichowki, Hyderabad.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
