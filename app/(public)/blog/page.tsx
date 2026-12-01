import type { Metadata } from "next";
import Link from "next/link";
import { formatPostDate, getPosts } from "@/lib/blog";
import { PageHeader } from "@/components/features/landing/PageHeader";

export const metadata: Metadata = {
  title: "Blog — studywithai.co",
  description:
    "Study techniques, exam planning and spaced repetition, from the studywithai.co team.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        label="Blog"
        title="Study smarter, not longer"
        intro="Study techniques, exam planning and spaced repetition."
      />
      <section className="mx-auto max-w-[760px] px-4 pb-16 sm:px-6 lg:pb-20">
        <ul className="flex flex-col gap-5">
          {getPosts().map((p) => (
            <li
              key={p.slug}
              className="rounded-[18px] border border-line bg-white p-6 shadow-card transition hover:shadow-lift"
            >
              <time dateTime={p.date} className="text-sm text-ash-600">
                {formatPostDate(p.date)}
              </time>
              <h2 className="mb-2 mt-1 font-serif text-[22px] font-semibold leading-snug">
                <Link href={`/blog/${p.slug}`} className="hover:text-cobalt">
                  {p.title}
                </Link>
              </h2>
              <p className="text-[15px] leading-[1.55] text-ink-soft">
                {p.description}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
