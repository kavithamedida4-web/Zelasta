"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { blogPosts, type BlogPost } from "@/data/blogs";
import { CUSTOM_BLOGS_EVENT, loadCustomBlogs } from "@/lib/customBlogs";

export default function BlogSection() {
  const [customPosts, setCustomPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    const sync = () => setCustomPosts(loadCustomBlogs());
    sync();
    window.addEventListener(CUSTOM_BLOGS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CUSTOM_BLOGS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const visiblePosts = [...customPosts, ...blogPosts].slice(0, 4);
  return (
    <section
      id="blogs"
      className="relative w-full bg-white py-16 sm:py-20 border-t border-[#E8DCDD] overflow-hidden"
    >
      {/* Subtle decorative botanical line on top-right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="pointer-events-none hidden md:block absolute top-4 right-4 w-44 h-44 text-[#D9BFC4] opacity-55"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M20 200 C80 140 130 90 195 25" />
        <path d="M90 130 C75 105 90 85 110 95" />
        <path d="M125 95 C110 70 125 50 145 60" />
        <path d="M155 65 C175 65 185 80 168 95" />
      </svg>

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-serif text-[34px] sm:text-[44px] leading-[1.15] text-[#3B182B] font-normal">
            News &amp; <span className="text-[#B5822A]">Blogs</span>
          </h2>

          {/* Delicate Botanical Divider */}
          <div className="mt-3.5 flex items-center justify-center gap-3 text-[#C89AA3]">
            <span className="w-10 h-[1px] bg-[#E2CCA5]" />
            <svg
              className="w-4 h-4 text-[#B5822A]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
            <span className="w-10 h-[1px] bg-[#DEC6CA]" />
          </div>
        </div>

        {/* 4-Column Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visiblePosts.map((post) => {
            const isExternalOrData =
              post.image.startsWith("data:") || post.image.startsWith("http");

            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col"
              >
                <div className="relative h-[190px] w-full rounded-xl overflow-hidden border border-[#E8DCDD] bg-white shadow-sm">
                  {isExternalOrData ? (
                    <img
                      src={post.image}
                      alt={post.title}
                      onError={(e) => {
                        e.currentTarget.src =
                          post.category === "HAIR"
                            ? "/images/offer-hair-prp.jpg"
                            : "/images/offer-facials.jpg";
                      }}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  ) : (
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                      className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  )}
                </div>

                <div className="mt-4 flex items-center gap-3 text-[10.5px] tracking-[0.14em] uppercase">
                  <span className="font-semibold text-[#7D3C5C]">
                    {post.category}
                  </span>
                </div>

                <h3 className="mt-2 font-serif text-[18px] leading-[1.35] text-[#331A28] group-hover:text-[#5B2340] transition-colors">
                  {post.title}
                </h3>

                <div className="mt-4 flex items-center gap-2.5 text-[10.5px] tracking-[0.16em] uppercase font-semibold text-[#5B2340]">
                  <span>READ</span>
                  <span className="w-6 h-[1.5px] bg-[#C8963E] group-hover:w-10 transition-all duration-300" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Centered VIEW ALL Pill */}
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-full border border-[#5B2340] text-[#331A28] hover:bg-[#5B2340] hover:text-white text-[11px] tracking-[0.14em] uppercase font-semibold px-9 py-3 transition-colors"
          >
            VIEW ALL
          </Link>
        </div>
      </div>
    </section>
  );
}
