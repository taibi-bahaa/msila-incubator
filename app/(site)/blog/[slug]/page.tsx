import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

type BlogPost = {
  title: string;
  excerpt: string | null;
  content: string | null;
  category: string | null;
  cover_image_url: string | null;
  published_at: string | null;
};

function formatDate(value: string | null) {
  if (!value) {
    return "Recently published";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("blog_posts")
    .select("title, excerpt, content, category, cover_image_url, published_at")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (!data) {
    notFound();
  }

  const post = data as BlogPost;

  return (
    <main className="relative min-h-screen overflow-hidden px-5 pb-20 pt-28 text-white sm:px-6 lg:px-8">
      <article className="mx-auto max-w-4xl py-12 sm:py-16">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-black text-[#9cf0ff] transition hover:text-[#4ce346]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Blog
        </Link>

        <p className="mt-8 text-sm font-black uppercase tracking-[0.18em] text-[#4ce346]">
          {post.category ?? "Incubator News"} - {formatDate(post.published_at)}
        </p>
        <h1 className="mt-5 text-4xl font-black leading-tight sm:text-6xl">
          {post.title}
        </h1>
        <p className="mt-6 text-lg leading-8 text-[#c4c6cf]">
          {post.excerpt}
        </p>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.055] shadow-2xl shadow-black/25">
          <Image
            src={post.cover_image_url || "/official/incubator-event-1.jpg"}
            alt={post.title}
            fill
            priority
            sizes="(min-width: 1024px) 896px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061b31]/45 to-transparent" />
        </div>

        <div className="mt-10 rounded-[1.75rem] border border-white/10 bg-white/[0.055] p-6 text-base leading-8 text-[#e0e3e5] shadow-xl shadow-black/20 backdrop-blur-xl sm:p-8">
          {(post.content ?? "")
            .split(/\n{2,}/)
            .filter(Boolean)
            .map((paragraph) => (
              <p key={paragraph} className="mb-5 last:mb-0">
                {paragraph}
              </p>
            ))}
        </div>
      </article>
    </main>
  );
}
