import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCatalog from "@/components/BlogCatalog";
import AddBlogButtonAndModal from "@/components/AddBlogButtonAndModal";

export const metadata: Metadata = {
  title: "The Zelasta Journal | Skin & Hair Care Blog",
  description:
    "Dermatologist-authored guides on HydraFacial, GFC, Exosomes Hair, QR678, Chemical Peels, and Laser Care at Zelasta Skin and Hair Clinic.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF3F2]">
      <Navbar />

      <main className="flex-1">
        {/* Journal Hero */}
        <section className="w-full bg-[#3B182B] text-white py-14 sm:py-16">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
            <nav className="flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase text-[#E6C8D0] mb-5">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>&rsaquo;</span>
              <span className="text-white font-semibold">Blog</span>
            </nav>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-[10.5px] tracking-[0.2em] uppercase text-[#F2C7D0] font-semibold mb-2">
                  WRITTEN BY OUR DERMATOLOGISTS
                </p>
                <h1 className="font-serif text-[38px] sm:text-[50px] leading-[1.1] font-normal">
                  The Zelasta{" "}
                  <span className="text-[#F5C45E]">Journal</span>
                </h1>
                <p className="mt-3 text-[14px] sm:text-[15px] text-white/80 max-w-2xl leading-relaxed">
                  Honest guides on skin &amp; hair treatments, recovery, and
                  evidence-based care worth your time.
                </p>
              </div>

              <AddBlogButtonAndModal />
            </div>
          </div>
        </section>

        <BlogCatalog />
      </main>

      <Footer />
    </div>
  );
}
