import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts, getBlogBySlug } from "@/data/blogs";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return { title: "Article Not Found | Zelasta Skin and Hair Clinic" };
  }
  return {
    title: `${post.title} | Zelasta Blog`,
    description: post.excerpt,
  };
}

async function BlogDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  return (
    <main className="flex-1">
      {/* Article Hero */}
      <section className="w-full bg-[#3B182B] text-white py-12 sm:py-16">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <nav className="flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase text-[#E6C8D0] mb-5">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="text-white font-semibold">{post.category}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-[11px] tracking-[0.14em] uppercase text-[#F2C7D0] mb-3">
            <span className="px-3 py-1 rounded-full bg-white/15 font-semibold">
              {post.category}
            </span>
            <span>{post.date}</span>
            <span>&bull;</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="font-serif text-[32px] sm:text-[44px] leading-[1.15] font-normal text-white">
            {post.title}
          </h1>

          <p className="mt-4 text-[13px] text-[#E6C8D0]">
            By <span className="text-white font-medium">{post.author}</span>
          </p>
        </div>
      </section>

      {/* Article Body */}
      <article className="max-w-[960px] mx-auto px-5 sm:px-8 py-12 sm:py-14">
        <div className="relative w-full h-[280px] sm:h-[400px] rounded-3xl overflow-hidden border border-[#E8DCDD] mb-10 shadow-sm">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 960px) 100vw, 900px"
            className="object-cover"
          />
        </div>

        <p className="text-[16px] sm:text-[17px] leading-[1.75] text-[#331A28] font-medium mb-8">
          {post.excerpt}
        </p>

        <div className="space-y-8">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-[24px] sm:text-[28px] text-[#331A28] mb-2.5">
                {section.heading}
              </h2>
              <p className="text-[15px] leading-[1.8] text-[#5C4A53]">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        {/* Related Service CTA Box */}
        <div className="mt-12 rounded-2xl bg-[#FAF3F2] border border-[#E8DCDD] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <p className="text-[10.5px] tracking-[0.18em] uppercase text-[#7D3C5C] font-semibold">
              RELATED TREATMENT
            </p>
            <h3 className="mt-1 font-serif text-[24px] text-[#331A28]">
              {post.relatedTreatmentName} at Zelasta
            </h3>
            <p className="mt-1 text-[13px] text-[#6A5760]">
              Every Tuesday Free Consultation &bull; Call +91 91777 87141
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href={`/treatments/${post.relatedTreatmentSlug}`}
              className="inline-flex items-center justify-center bg-[#5B2340] hover:bg-[#491b33] text-white text-[11px] tracking-[0.12em] uppercase font-semibold px-6 py-3 rounded-full transition-colors"
            >
              Explore Service &rarr;
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center justify-center border border-[#5B2340] text-[#331A28] hover:bg-[#5B2340] hover:text-white text-[11px] tracking-[0.12em] uppercase font-semibold px-5 py-3 rounded-full transition-colors"
            >
              All Blogs
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <Suspense
        fallback={
          <div className="flex-1 bg-[#3B182B] min-h-[420px] flex items-center justify-center text-white/75 text-sm">
            Loading article...
          </div>
        }
      >
        <BlogDetailContent params={params} />
      </Suspense>
      <Footer />
    </div>
  );
}
