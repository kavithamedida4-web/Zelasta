"use client";

import { useEffect, useRef, useState } from "react";
import type { BlogPost } from "@/data/blogs";
import { createBlogSlug, saveCustomBlog } from "@/lib/customBlogs";

const DEFAULT_IMAGES: Record<"SKIN" | "HAIR", string> = {
  SKIN: "/images/offer-facials.jpg",
  HAIR: "/images/offer-hair-prp.jpg",
};

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const maxWidth = 1000;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Could not process image."));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export default function AddBlogButtonAndModal() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<"SKIN" | "HAIR">("SKIN");
  const [description, setDescription] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setImagePreview(dataUrl);
      setImageUrlInput("");
    } catch {
      setError("Please select a valid image file (JPG, PNG, or WEBP).");
    }
  };

  const resetForm = () => {
    setTitle("");
    setCategory("SKIN");
    setDescription("");
    setImagePreview("");
    setImageUrlInput("");
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedDesc = description.trim();
    if (!trimmedTitle || !trimmedDesc) {
      setError("Please enter both a blog title and description.");
      return;
    }

    const finalImage =
      imagePreview || imageUrlInput.trim() || DEFAULT_IMAGES[category];
    const paragraphs = trimmedDesc
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);

    const newPost: BlogPost = {
      slug: createBlogSlug(trimmedTitle),
      title: trimmedTitle,
      category,
      date: new Date().toLocaleDateString("en-US"),
      readTime: `${Math.max(1, Math.ceil(trimmedDesc.split(/\s+/).length / 180))} min read`,
      author: "Zelasta Dermatology Team (MBBS, MD, DDVL)",
      excerpt: trimmedDesc,
      image: finalImage,
      relatedTreatmentSlug:
        category === "HAIR" ? "hair-transplantation" : "hydra-facials-and-all",
      relatedTreatmentName:
        category === "HAIR" ? "Hair Transplantation" : "Hydra Facials",
      sections: paragraphs.map((body, idx) => ({
        heading: idx === 0 ? "Overview" : `Key Point ${idx + 1}`,
        body,
      })),
    };

    try {
      saveCustomBlog(newPost);
      resetForm();
      setOpen(false);
    } catch {
      setError(
        "Storage is full in this browser. Please use a smaller image or remove an older custom post."
      );
    }
  };

  const activePreview = imagePreview || imageUrlInput.trim();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-full bg-[#F5C45E] hover:bg-[#eab546] text-[#3B182B] text-[11px] tracking-[0.14em] uppercase font-semibold px-6 py-3 shadow-[0_8px_22px_rgba(0,0,0,0.22)] transition-all cursor-pointer shrink-0"
      >
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14" />
          <path d="M5 12h14" />
        </svg>
        <span>Add Blog</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-blog-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[560px] rounded-3xl bg-[#FAF3F2] border border-[#E5D3B8] text-[#3B182B] shadow-[0_28px_70px_rgba(18,6,12,0.45)] overflow-hidden my-auto"
          >
            {/* Modal Header */}
            <div className="bg-[#3B182B] text-white px-6 sm:px-8 py-5 flex items-center justify-between gap-4 border-b border-[#F5C45E]/30">
              <div>
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#F5C45E] font-semibold">
                  THE ZELASTA JOURNAL
                </p>
                <h2
                  id="add-blog-modal-title"
                  className="font-serif text-[24px] leading-tight font-normal text-white mt-0.5"
                >
                  Create New Blog Post
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close add blog form"
                onClick={() => setOpen(false)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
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
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
              {error && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-[12.5px] text-red-700">
                  {error}
                </div>
              )}

              {/* Category Toggle */}
              <div>
                <label className="block text-[10.5px] tracking-[0.14em] uppercase text-[#6A5760] font-semibold mb-1.5">
                  Category
                </label>
                <div className="grid grid-cols-2 rounded-full bg-[#EDE0E2] p-1">
                  {(["SKIN", "HAIR"] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`py-2 rounded-full text-[11.5px] tracking-[0.1em] uppercase font-semibold transition-all cursor-pointer ${
                        category === cat
                          ? "bg-[#5B2340] text-white shadow-sm"
                          : "text-[#5C4A53] hover:text-[#3B182B]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Image Upload + Optional URL */}
              <div>
                <label className="block text-[10.5px] tracking-[0.14em] uppercase text-[#6A5760] font-semibold mb-1.5">
                  Blog Image
                </label>
                <div className="rounded-2xl bg-white border border-[#E8DCDD] p-3.5 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                      id="blog-image-upload"
                    />
                    <label
                      htmlFor="blog-image-upload"
                      className="inline-flex items-center gap-2 rounded-full bg-[#5B2340] hover:bg-[#491b33] text-white text-[11px] tracking-[0.1em] uppercase font-semibold px-4 py-2 cursor-pointer transition-colors"
                    >
                      Upload Image
                    </label>
                    <span className="text-[11.5px] text-[#7A636E]">
                      or paste image URL below
                    </span>
                  </div>

                  <input
                    type="url"
                    placeholder="https://... (optional if uploading a file)"
                    value={imageUrlInput}
                    onChange={(e) => {
                      setImageUrlInput(e.target.value);
                      if (e.target.value.trim()) setImagePreview("");
                    }}
                    className="w-full rounded-lg border border-[#E8DCDD] focus:border-[#5B2340] px-3 py-2 text-[12.5px] text-[#3B182B] outline-none bg-[#FAF7F7]"
                  />

                  {activePreview && (
                    <div className="relative h-[140px] w-full rounded-xl overflow-hidden border border-[#E8DCDD] bg-[#FAF3F2]">
                      <img
                        src={activePreview}
                        alt="Blog preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Title */}
              <div>
                <label
                  htmlFor="blog-title-input"
                  className="block text-[10.5px] tracking-[0.14em] uppercase text-[#6A5760] font-semibold mb-1.5"
                >
                  Title*
                </label>
                <input
                  id="blog-title-input"
                  type="text"
                  required
                  placeholder="Enter blog title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border border-[#D9C5C8] focus:border-[#5B2340] px-3.5 py-2.5 text-[13.5px] text-[#3B182B] outline-none bg-white"
                />
              </div>

              {/* Description */}
              <div>
                <label
                  htmlFor="blog-desc-input"
                  className="block text-[10.5px] tracking-[0.14em] uppercase text-[#6A5760] font-semibold mb-1.5"
                >
                  Description*
                </label>
                <textarea
                  id="blog-desc-input"
                  required
                  rows={4}
                  placeholder="Write your blog description or article content..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-[#D9C5C8] focus:border-[#5B2340] px-3.5 py-2.5 text-[13.5px] text-[#3B182B] outline-none bg-white resize-y"
                />
              </div>

              {/* Post Button */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-[#D9C5C8] text-[#5C4A53] hover:text-[#3B182B] text-[11px] tracking-[0.12em] uppercase font-semibold px-5 py-3 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#5B2340] hover:bg-[#491b33] border border-[#D4A446]/60 text-white text-[11px] tracking-[0.14em] uppercase font-semibold px-8 py-3 shadow-md transition-colors cursor-pointer"
                >
                  Post
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
