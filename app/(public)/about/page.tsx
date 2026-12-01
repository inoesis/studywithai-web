import type { Metadata } from "next";
import Link from "next/link";
import { APP_URL } from "@/lib/site";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/features/landing/PageHeader";
import { primaryBtn } from "@/components/features/landing/content";

export const metadata: Metadata = {
  title: "About — studywithai.co",
  description:
    "studywithai.co is the study companion that plans your week, drills you at the right moment, and shows you what's stuck.",
  alternates: { canonical: "/about" },
};

const POINTS = [
  {
    title: "A plan, not a pile of notes",
    body: "Add a subject and your exam date. We turn your material into topics and spread them across your calendar, so every day has a clear list of what to study.",
  },
  {
    title: "Review at the right moment",
    body: "Spaced repetition brings each topic back just before you would forget it, with flashcards and quizzes made from your own notes.",
  },
  {
    title: "See what's stuck",
    body: "Mastery, streaks and weak topics show where your time should go next. Invite a mentor and they see the same picture.",
  },
  {
    title: "Plans from people who passed",
    body: "In the marketplace, students and educators publish the planners that worked for them, so you can start from a proven plan.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About"
        title={
          <>
            We help students <span className="marker">study on a plan.</span>
          </>
        }
        intro="studywithai.co is the study companion that plans your week, drills you at the right moment, and shows you what's stuck."
      />
      <section className="mx-auto max-w-[1000px] px-4 pb-16 sm:px-6 lg:pb-20">
        <div className="grid gap-5 sm:grid-cols-2">
          {POINTS.map((p) => (
            <div
              key={p.title}
              className="rounded-[18px] border border-line bg-white p-6 shadow-card"
            >
              <h2 className="mb-2 font-serif text-[21px] font-semibold">
                {p.title}
              </h2>
              <p className="text-[15px] leading-[1.55] text-ink-soft">
                {p.body}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="mb-6 text-lg text-ink-soft">
            Your notes stay yours. We don&apos;t sell them.
          </p>
          <Link
            href={`${APP_URL}/signup`}
            className={cn(primaryBtn, "rounded-[12px] px-6 py-3.5 text-base")}
          >
            Start a study plan
          </Link>
        </div>
      </section>
    </>
  );
}
