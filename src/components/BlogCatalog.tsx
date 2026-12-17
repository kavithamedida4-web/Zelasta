"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { blogPosts, type BlogPost } from "@/data/blogs";
import {
  CUSTOM_BLOGS_EVENT,
  deleteCustomBlog,
  loadCustomBlogs,
} from "@/lib/customBlogs";

type BlogFilter = "ALL" | "SKIN" | "HAIR";

export default function BlogCatalog() {
  const [filter, setFilter] = useState<BlogFilter>("ALL");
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

  const customSlugs = new Set(customPosts.map((p) => p.slug));
  const featuredPost = blogPosts[0];
  const baseGridPosts =
    filter === "ALL"
      ? [...customPosts, ...blogPosts.slice(1)]
      : [...customPosts, ...blogPosts].filter(
          (post) => post.category === filter
        );
  const gridPosts = baseGridPosts;

  return (
    <section className="w-full bg-[#FAF3F2] py-12 sm:py-16">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Featured Article Spotlight Card */}
        <Link
          href={`/blog/${featuredPost.slug}`}
          className="group rounded-2xl bg-white border border-[#E8DCDD] overflow-hidden shadow-[0_12px_32px_rgba(51,26,40,0.06)] grid grid-cols-1 md:grid-cols-12 hover:border-[#5B2340]/45 transition-all"
        >
          <div className="md:col-span-6 relative min-h-[260px] sm:min-h-[320px]">
            <Image
              src={featuredPost.image}
              alt={featuredPost.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 660px"
              className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>

          <div className="md:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
            <p className="text-[10.5px] tracking-[0.18em] uppercase text-[#7D3C5C] font-semibold">
              FEATURED &bull; {featuredPost.category}
            </p>
            <h2 className="mt-2.5 font-serif text-[26px] sm:text-[32px] leading-[1.2] text-[#3B182B] group-hover:text-[#5B2340] transition-colors">
              {featuredPost.title}
            </h2>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[#6A5760]">
              {featuredPost.excerpt}
            </p>
            <div className="mt-5 flex items-center justify-between text-[12px]">
              <span className="text-[#7A636E]">{featuredPost.readTime}</span>
              <span className="font-semibold text-[#5B2340] tracking-wider uppercase text-[11px]">
                Read Article &rarr;
              </span>
            </div>
          </div>
        </Link>

        {/* 2-Column Main Journal Area: 3-Col Grid + Sticky Concierge Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 9 Cols: Filter Tabs + 3-Col Article Cards */}
          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="inline-flex items-center gap-2 bg-white p-1.5 rounded-full border border-[#E8DCDD]">
                {(["ALL", "SKIN", "HAIR"] as BlogFilter[]).map((tab) => {
                  const active = filter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilter(tab)}
                      className={`px-5 py-1.5 rounded-full text-[11px] tracking-[0.12em] uppercase font-semibold transition-all cursor-pointer ${
                        active
                          ? "bg-[#3B182B] text-white"
                          : "text-[#5C4A53] hover:text-[#331A28]"
                      }`}
                    >
                      {tab === "ALL" ? "All" : tab}
                    </button>
                  );
                })}
              </div>

              <p className="text-[12px] text-[#7A636E]">
                {gridPosts.length}{" "}
                {gridPosts.length === 1 ? "article" : "articles"}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gridPosts.map((post) => {
                const isCustom = customSlugs.has(post.slug);
                const isExternalOrData =
                  post.image.startsWith("data:") ||
                  post.image.startsWith("http");

                return (
                  <div
                    key={post.slug}
                    className="group relative rounded-xl bg-white border border-[#E8DCDD] overflow-hidden flex flex-col hover:border-[#5B2340]/50 hover:shadow-md transition-all"
                  >
                    <Link
                      href={`/blog/${post.slug}`}
                      className="flex flex-col flex-1"
                    >
                      <div className="relative h-[180px] w-full bg-[#FAF3F2] overflow-hidden">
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
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        ) : (
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                            className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        )}
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-[10px] tracking-[0.16em] uppercase font-semibold text-[#7D3C5C]">
                              {post.category}
                            </p>
                            {isCustom && (
                              <span className="px-2 py-0.5 rounded-full bg-[#FAF3F2] border border-[#E5D3B8] text-[9px] tracking-[0.1em] uppercase font-semibold text-[#B5822A]">
                                New
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1.5 font-serif text-[18px] leading-snug text-[#331A28] group-hover:text-[#5B2340] transition-colors">
                            {post.title}
                          </h3>
                          <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#6A5760] line-clamp-3">
                            {post.excerpt}
                          </p>
                        </div>
                      </div>
                    </Link>

                    {isCustom && (
                      <button
                        type="button"
                        onClick={() => deleteCustomBlog(post.slug)}
                        aria-label={`Remove ${post.title}`}
                        className="absolute top-2.5 right-2.5 z-10 rounded-full bg-white/90 hover:bg-white border border-[#E8DCDD] text-[#5B2340] text-[10px] font-semibold px-2.5 py-1 shadow-xs cursor-pointer transition-colors"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 3 Cols: Sticky Dark Plum Concierge Card */}
          <aside className="lg:col-span-3 lg:sticky lg:top-[100px]">
            <div className="rounded-2xl bg-[#3B182B] text-white p-6 shadow-md">
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#F2C7D0] font-semibold">
                CONCIERGE
              </p>
              <h3 className="mt-1.5 font-serif text-[22px] leading-snug font-normal">
                Private care, by appointment
              </h3>
              <p className="mt-2.5 text-[12px] leading-relaxed text-white/80">
                Discreet consultations with our MD dermatologists at Liberty
                Plaza, Tolichowki. Personalized skin &amp; hair plans.
              </p>

              <div className="mt-5 space-y-2.5">
                <a
                  href="https://wa.me/919177787141"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center rounded-lg border border-white/25 hover:border-[#F2C7D0] py-2.5 text-[12px] text-white transition-colors"
                >
                  WhatsApp your concierge
                </a>
                <a
                  href="tel:+919177787141"
                  className="block w-full text-center rounded-lg border border-white/25 hover:border-[#F2C7D0] py-2.5 text-[12px] text-white transition-colors"
                >
                  +91 91777 87141
                </a>
                <Link
                  href="/contact"
                  className="block w-full text-center rounded-lg bg-[#5B2340] hover:bg-[#6E2D4F] py-2.5 text-[12px] font-medium text-white transition-colors"
                >
                  Book a clinic or video visit
                </Link>
              </div>

              <p className="mt-4 pt-3 border-t border-white/15 text-[10px] leading-relaxed text-white/65">
                Every consultation is confidential. Photographs are taken only
                with written consent.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
