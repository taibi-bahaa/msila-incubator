"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpenText,
  Eye,
  FilePenLine,
  Loader2,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";

type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  cover_image_url: string | null;
  status: "draft" | "published";
  published_at: string | null;
  updated_at: string | null;
};

type BlogFormState = {
  id: string | null;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  cover_image_url: string;
  status: "draft" | "published";
};

const emptyForm: BlogFormState = {
  id: null,
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  category: "Founder Guide",
  cover_image_url: "/official/incubator-event-1.jpg",
  status: "draft",
};

const coverImages = [
  "/official/incubator-event-1.jpg",
  "/official/incubator-event-2.jpg",
  "/official/incubator-event-3.jpg",
  "/mockups/facility-coworking.png",
  "/mockups/facility-fablab.png",
  "/mockups/facility-biolab.png",
] as const;

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function formatDate(value: string | null) {
  if (!value) {
    return "Not published";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export default function AdminBlogManagerPage() {
  const supabase = useMemo(() => createClient(), []);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [form, setForm] = useState<BlogFormState>(emptyForm);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    async function loadPosts() {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("blog_posts")
        .select(
          "id, title, slug, excerpt, content, category, cover_image_url, status, published_at, updated_at",
        )
        .order("updated_at", { ascending: false });

      if (error) {
        toast.error("Unable to load blog posts", {
          description: error.message,
        });
      } else {
        setPosts((data ?? []) as BlogPost[]);
      }

      setIsLoading(false);
    }

    loadPosts();
  }, [supabase]);

  function startNewPost() {
    setForm(emptyForm);
  }

  function editPost(post: BlogPost) {
    setForm({
      id: post.id,
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      cover_image_url: post.cover_image_url ?? "/official/incubator-event-1.jpg",
      status: post.status,
    });
  }

  async function savePost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const title = form.title.trim();
    const slug = (form.slug.trim() || slugify(title)).toLowerCase();
    const excerpt = form.excerpt.trim();
    const content = form.content.trim();

    if (!title || !slug || !excerpt || !content) {
      toast.error("Missing blog content", {
        description: "Title, slug, excerpt, and article body are required.",
      });
      return;
    }

    setIsSaving(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    const payload = {
      title,
      slug,
      excerpt,
      content,
      category: form.category,
      cover_image_url: form.cover_image_url || null,
      status: form.status,
      published_at: form.status === "published" ? new Date().toISOString() : null,
      author_id: user?.id ?? null,
      updated_at: new Date().toISOString(),
    };

    const result = form.id
      ? await supabase
          .from("blog_posts")
          .update(payload)
          .eq("id", form.id)
          .select(
            "id, title, slug, excerpt, content, category, cover_image_url, status, published_at, updated_at",
          )
          .single()
      : await supabase
          .from("blog_posts")
          .insert(payload)
          .select(
            "id, title, slug, excerpt, content, category, cover_image_url, status, published_at, updated_at",
          )
          .single();

    if (result.error) {
      toast.error("Blog save failed", {
        description: result.error.message,
      });
      setIsSaving(false);
      return;
    }

    const savedPost = result.data as BlogPost;
    setPosts((currentPosts) => {
      const exists = currentPosts.some((post) => post.id === savedPost.id);

      if (exists) {
        return currentPosts.map((post) =>
          post.id === savedPost.id ? savedPost : post,
        );
      }

      return [savedPost, ...currentPosts];
    });
    setForm({
      id: savedPost.id,
      title: savedPost.title,
      slug: savedPost.slug,
      excerpt: savedPost.excerpt,
      content: savedPost.content,
      category: savedPost.category,
      cover_image_url: savedPost.cover_image_url ?? "",
      status: savedPost.status,
    });
    setIsSaving(false);
    toast.success(form.id ? "Blog post updated" : "Blog post created", {
      description:
        savedPost.status === "published"
          ? "The article is visible on the public Blog page."
          : "The article is saved as a draft.",
    });
  }

  async function deletePost(postId: string) {
    setDeletingId(postId);
    const { error } = await supabase.from("blog_posts").delete().eq("id", postId);

    if (error) {
      toast.error("Delete failed", {
        description: error.message,
      });
    } else {
      setPosts((currentPosts) =>
        currentPosts.filter((post) => post.id !== postId),
      );

      if (form.id === postId) {
        setForm(emptyForm);
      }

      toast.success("Blog post deleted");
    }

    setDeletingId(null);
  }

  return (
    <main className="mx-auto max-w-7xl space-y-8">
      <section className="rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.055] p-7 shadow-2xl shadow-black/15 backdrop-blur-2xl sm:p-9">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-[#9cf0ff]/30 bg-[#00daf3]/10 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#9cf0ff]">
              Blog Manager
            </p>
            <h1 className="mt-6 text-3xl font-black leading-tight text-white sm:text-5xl">
              WordPress-style publishing for BISpace.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#c4c6cf]">
              Create, edit, publish, unpublish, and delete incubator articles
              directly from Supabase.
            </p>
          </div>
          <button
            type="button"
            onClick={startNewPost}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00daf3] to-[#4ce346] px-6 text-sm font-black text-[#001f24] shadow-[0_0_24px_rgba(0,218,243,0.22)] transition hover:scale-[1.02]"
          >
            <Plus size={17} aria-hidden="true" />
            New Article
          </button>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.72fr_1.28fr]">
        <div className="rounded-xl border border-white/10 bg-white/[0.055] p-5 backdrop-blur-2xl">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-black text-white">Articles</h2>
            <BookOpenText className="text-[#9cf0ff]" size={24} />
          </div>

          <div className="max-h-[760px] space-y-3 overflow-y-auto pr-1">
            {isLoading ? (
              <div className="rounded-xl border border-white/10 bg-[#041628]/70 p-8 text-center">
                <Loader2
                  className="mx-auto animate-spin text-[#9cf0ff]"
                  size={28}
                />
                <p className="mt-3 text-sm font-bold text-[#c4c6cf]">
                  Loading posts...
                </p>
              </div>
            ) : posts.length === 0 ? (
              <div className="rounded-xl border border-white/10 bg-[#041628]/70 p-8 text-center">
                <p className="text-base font-black text-white">
                  No posts yet
                </p>
                <p className="mt-2 text-sm text-[#c4c6cf]">
                  Create the first article from the editor.
                </p>
              </div>
            ) : (
              <AnimatePresence initial={false}>
                {posts.map((post) => (
                  <motion.article
                    key={post.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    className={`rounded-xl border p-4 transition ${
                      form.id === post.id
                        ? "border-[#9cf0ff]/45 bg-[#00daf3]/10"
                        : "border-white/10 bg-[#041628]/70"
                    }`}
                  >
                    <div className="flex gap-3">
                      <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-white/[0.06]">
                        <Image
                          src={
                            post.cover_image_url ||
                            "/official/incubator-event-1.jpg"
                          }
                          alt={post.title}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${
                              post.status === "published"
                                ? "bg-[#4ce346]/10 text-[#4ce346]"
                                : "bg-white/[0.06] text-[#c4c6cf]"
                            }`}
                          >
                            {post.status}
                          </span>
                          <span className="text-[11px] font-bold text-[#c4c6cf]">
                            {formatDate(post.published_at)}
                          </span>
                        </div>
                        <h3 className="mt-2 truncate text-sm font-black text-white">
                          {post.title}
                        </h3>
                        <p className="mt-1 truncate text-xs text-[#9cf0ff]">
                          /blog/{post.slug}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => editPost(post)}
                        className="inline-flex h-9 items-center gap-2 rounded-full border border-[#9cf0ff]/30 px-3 text-xs font-black text-[#9cf0ff] transition hover:bg-[#00daf3]/10"
                      >
                        <FilePenLine size={14} />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deletePost(post.id)}
                        disabled={deletingId === post.id}
                        className="inline-flex h-9 items-center gap-2 rounded-full border border-red-300/45 px-3 text-xs font-black text-red-200 transition hover:bg-red-400/10 disabled:opacity-60"
                      >
                        {deletingId === post.id ? (
                          <Loader2 className="animate-spin" size={14} />
                        ) : (
                          <Trash2 size={14} />
                        )}
                        Delete
                      </button>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>

        <form
          onSubmit={savePost}
          className="rounded-xl border border-white/10 bg-white/[0.055] p-6 backdrop-blur-2xl"
        >
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#4ce346]">
                Article Editor
              </p>
              <h2 className="mt-2 text-2xl font-black text-white">
                {form.id ? "Edit article" : "Create article"}
              </h2>
            </div>
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00daf3] to-[#4ce346] px-6 text-sm font-black text-[#001f24] transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? (
                <Loader2 className="animate-spin" size={17} />
              ) : (
                <Save size={17} />
              )}
              {isSaving ? "Saving..." : "Save Article"}
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
                Title
              </span>
              <input
                value={form.title}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    title: event.target.value,
                    slug:
                      current.slug === slugify(current.title)
                        ? slugify(event.target.value)
                        : current.slug,
                  }))
                }
                className="h-12 w-full rounded-xl border border-white/10 bg-[#0a243d]/90 px-4 text-sm font-bold text-white outline-none transition focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
                Slug
              </span>
              <input
                value={form.slug}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    slug: slugify(event.target.value),
                  }))
                }
                className="h-12 w-full rounded-xl border border-white/10 bg-[#0a243d]/90 px-4 text-sm font-bold text-white outline-none transition focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
                Category
              </span>
              <select
                value={form.category}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    category: event.target.value,
                  }))
                }
                className="h-12 w-full rounded-xl border border-white/10 bg-[#0a243d]/90 px-4 text-sm font-bold text-white outline-none transition focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
              >
                <option>Founder Guide</option>
                <option>Incubator News</option>
                <option>Intellectual Property</option>
                <option>Facilities</option>
                <option>Events</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
                Status
              </span>
              <select
                value={form.status}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    status: event.target.value as BlogFormState["status"],
                  }))
                }
                className="h-12 w-full rounded-xl border border-white/10 bg-[#0a243d]/90 px-4 text-sm font-bold text-white outline-none transition focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </label>
          </div>

          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
              Excerpt
            </span>
            <textarea
              value={form.excerpt}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  excerpt: event.target.value,
                }))
              }
              rows={3}
              className="w-full rounded-xl border border-white/10 bg-[#0a243d]/90 px-4 py-3 text-sm font-bold leading-6 text-white outline-none transition focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
            />
          </label>

          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
              Article Body
            </span>
            <textarea
              value={form.content}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  content: event.target.value,
                }))
              }
              rows={10}
              className="w-full rounded-xl border border-white/10 bg-[#0a243d]/90 px-4 py-3 text-sm font-bold leading-7 text-white outline-none transition focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
            />
          </label>

          <div className="mt-5">
            <p className="mb-3 text-sm font-bold text-[#c4c6cf]">
              Cover Image
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              {coverImages.map((image) => (
                <button
                  key={image}
                  type="button"
                  onClick={() =>
                    setForm((current) => ({
                      ...current,
                      cover_image_url: image,
                    }))
                  }
                  className={`group relative aspect-video overflow-hidden rounded-xl border ${
                    form.cover_image_url === image
                      ? "border-[#4ce346]"
                      : "border-white/10"
                  }`}
                >
                  <Image
                    src={image}
                    alt="Article cover option"
                    fill
                    sizes="(min-width: 768px) 25vw, 100vw"
                    className="object-cover transition group-hover:scale-105"
                  />
                  {form.cover_image_url === image ? (
                    <span className="absolute right-2 top-2 rounded-full bg-[#4ce346] px-2 py-1 text-[10px] font-black text-[#001f24]">
                      Selected
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-white/10 bg-[#041628]/70 p-5">
            <div className="flex items-center gap-2 text-sm font-black text-[#9cf0ff]">
              <Eye size={17} />
              Public preview summary
            </div>
            <h3 className="mt-3 text-2xl font-black text-white">
              {form.title || "Article title"}
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#c4c6cf]">
              {form.excerpt || "The article excerpt will appear here."}
            </p>
          </div>
        </form>
      </section>
    </main>
  );
}
