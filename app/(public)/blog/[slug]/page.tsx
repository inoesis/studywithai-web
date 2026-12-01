import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPostDate, getPost, getPosts } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

// Every post is built at build time; any other slug is a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: `${post.title} — studywithai.co`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-[720px] px-4 pb-16 pt-12 sm:px-6 lg:pb-20 lg:pt-16">
      <Link
        href="/blog"
        className="text-sm font-semibold text-cobalt hover:text-cobalt-dark"
      >
        ← All posts
      </Link>
      <time dateTime={post.date} className="mt-6 block text-sm text-ash-600">
        {formatPostDate(post.date)}
      </time>
      <h1 className="mb-8 mt-2 font-serif text-[32px] font-semibold leading-[1.15] tracking-[-0.01em] sm:text-[42px]">
        {post.title}
      </h1>
      <article
        className="prose prose-lg max-w-none prose-headings:font-serif prose-a:text-cobalt"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
    </div>
  );
}
