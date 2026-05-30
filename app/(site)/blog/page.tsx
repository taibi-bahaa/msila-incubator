import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpenText } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { createClient } from "@/lib/supabase/server";

type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  category: string | null;
  cover_image_url: string | null;
  published_at: string | null;
};

function formatDate(value: string | null) {
  if (!value) {
    return "Recently published";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export default async function BlogPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("blog_posts")
    .select("id, title, slug, excerpt, category, cover_image_url, published_at")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  const posts = (data ?? []) as BlogPost[];

  return (
    <PageShell
      eyebrow="Blog & Resources"
      title="Practical knowledge for student founders."
      description="Guides and announcements for Decree 1275, startup labelling, patent preparation, lab access, founder stories, and incubator events."
    >
      {posts.length === 0 ? (
        <section className="rounded-[1.75rem] border border-white/10 bg-[#061b31]/78 p-7 text-center">
          <BookOpenText
            className="mx-auto text-[#4ce346]"
            size={34}
            aria-hidden="true"
          />
          <h2 className="mt-4 text-2xl font-black text-white">
            No published articles yet
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#c4c6cf]">
            When administrators publish incubator news or founder guides, they
            will appear here automatically from Supabase.
          </p>
        </section>
      ) : (
        <section className="grid gap-4 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.055] shadow-xl shadow-black/20 backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#9cf0ff]/35"
            >
              <div className="relative h-52">
                <Image
                  src={post.cover_image_url || "/official/incubator-event-1.jpg"}
                  alt={post.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061b31] to-transparent" />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-[#4ce346]">
                    {post.category ?? "Incubator News"}
                  </p>
                  <span className="text-xs font-bold text-[#c4c6cf]">
                    {formatDate(post.published_at)}
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-black leading-7 text-white">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#c4c6cf]">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-black text-[#9cf0ff] transition hover:text-[#4ce346]"
                >
                  Read article
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </section>
      )}
    </PageShell>
  );
}
