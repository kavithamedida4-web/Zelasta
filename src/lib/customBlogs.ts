import type { BlogPost } from "@/data/blogs";

const STORAGE_KEY = "zelasta_custom_blogs_v1";
export const CUSTOM_BLOGS_EVENT = "zelasta-blogs-updated";

export function loadCustomBlogs(): BlogPost[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as BlogPost[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomBlog(post: BlogPost): BlogPost[] {
  const existing = loadCustomBlogs();
  const updated = [post, ...existing];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event(CUSTOM_BLOGS_EVENT));
  return updated;
}

export function deleteCustomBlog(slug: string): BlogPost[] {
  const existing = loadCustomBlogs();
  const updated = existing.filter((p) => p.slug !== slug);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event(CUSTOM_BLOGS_EVENT));
  return updated;
}

export function createBlogSlug(title: string): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 60);
  return `${base || "zelasta-blog"}-${Date.now().toString(36)}`;
}
