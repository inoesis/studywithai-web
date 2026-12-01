import Link from "next/link";
import { APP_URL } from "@/lib/site";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Flame,
  Play,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { primaryBtn } from "./content";
import { HeroFlashcard, RotatingWord, StreakCount } from "./motion";

const WEEK = [
  { day: "M", dot: "bg-mint" },
  { day: "T", dot: "bg-marker" },
  { day: "W", dot: "bg-white", today: true },
  { day: "T", dot: "bg-blush" },
  { day: "F", dot: "bg-ice" },
  { day: "S" },
  { day: "S" },
];

const TASKS = [
  {
    time: "10:00",
    title: "Krebs cycle review",
    meta: "14 cards · Biology 201",
    tag: "Due",
    tagClass: "bg-ochre-tint text-ochre",
  },
  {
    time: "11:30",
    title: "Read chapter 5 §2",
    meta: "Organic chem · 18 min",
    tag: "Reading",
    tagClass: "bg-cobalt-tint text-cobalt",
  },
  {
    time: "14:00",
    title: "Quiz: WWII causes",
    meta: "World history · 10 questions",
    tag: "Quiz",
    tagClass: "bg-cobalt-tint text-cobalt",
  },
];

// Faint ruled-notebook lines behind the hero
const ruledPaper = {
  backgroundImage:
    "linear-gradient(to bottom, transparent 47px, rgba(41,50,236,0.07) 47px, rgba(41,50,236,0.07) 48px, transparent 48px)",
  backgroundSize: "100% 48px",
};

export function Hero() {
  return (
    <section id="top" className="bg-paper" style={ruledPaper}>
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pb-20 lg:pt-12">
        <div>
          <div className="mb-6 inline-flex animate-fade-up items-center gap-2 rounded-full bg-cobalt-tint px-[13px] py-[7px] text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt">
            <Sparkles className="h-3.5 w-3.5" /> Your AI study companion
          </div>
          <h1 className="isolate mb-6 animate-fade-up font-sans text-[40px] font-medium leading-[1.04] tracking-[-0.02em] sm:text-[56px] lg:text-[60px]">
            Your{" "}
            <span className="inline-block -rotate-[0.6deg] rounded bg-marker px-3">
              <RotatingWord words={["Exam", "Study", "Semester"]} />
            </span>
            <br />
            planned{" "}
            <span className="relative whitespace-nowrap">
              to the day
              <span className="absolute -inset-x-0.5 bottom-[0.12em] -z-10 h-[0.27em] -rotate-[0.6deg] rounded-sm bg-marker" />
            </span>
            .
          </h1>
          <p className="mb-8 max-w-[520px] animate-fade-up text-[17px] leading-[1.55] text-ink-soft sm:text-[19px]">
            studywithai.co turns your notes into a spaced-repetition plan —
            flashcards, quizzes, and a calendar that tells you exactly what to
            review, and when.
          </p>
          <div className="mb-5 flex animate-fade-up flex-wrap items-center gap-3.5">
            <Link
              href={`${APP_URL}/signup`}
              className={cn(
                primaryBtn,
                "rounded-xl px-[26px] py-[15px] text-base shadow-[0_2px_0_rgba(14,15,12,0.04),0_12px_28px_rgba(41,50,236,0.22)]",
              )}
            >
              Start a study plan <ArrowRight className="h-[18px] w-[18px]" />
            </Link>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-xl border border-ash-400 bg-white px-6 py-[15px] text-base font-semibold text-ink transition hover:border-ash-500 hover:shadow-soft"
            >
              <Play className="h-4 w-4" /> See how it works
            </a>
          </div>
          <div className="flex animate-fade-up items-center gap-2 text-sm text-ash-600">
            <Check className="h-4 w-4 shrink-0 text-leaf" /> Free to start · No
            card required · Cancel anytime
          </div>
        </div>

        {/* Product preview */}
        <div className="relative h-[500px] animate-fade-up [animation-delay:120ms] lg:h-[520px]">
          <div className="absolute left-0 right-3 top-6 rounded-[20px] border-[1.5px] border-ink bg-white p-4 shadow-sticker sm:right-6 sm:p-[22px]">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-[18px] w-[18px] text-cobalt" />
                <span className="font-serif text-[17px] font-semibold">
                  Today · Wednesday
                </span>
              </div>
              <span className="font-mono text-xs text-ash-600">
                Day 6 of 21
              </span>
            </div>
            <div className="mb-[18px] grid grid-cols-7 gap-1.5">
              {WEEK.map((w, i) => (
                <div
                  key={i}
                  className={cn(
                    "rounded-[10px] py-2 text-center text-[11px] font-semibold",
                    w.today
                      ? "bg-cobalt text-white"
                      : w.dot
                        ? "text-ash-600"
                        : "text-ash-400",
                  )}
                >
                  {w.day}
                  {w.dot && (
                    <div
                      className={cn(
                        "mx-auto mt-[5px] h-[5px] w-[5px] rounded-full",
                        w.dot,
                      )}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-[9px]">
              {TASKS.map((t) => (
                <div
                  key={t.time}
                  className="grid grid-cols-[44px_1fr_auto] items-center gap-3 rounded-xl border border-line-soft px-3 py-[11px]"
                >
                  <span className="font-mono text-[11px] text-ash-600">
                    {t.time}
                  </span>
                  <div>
                    <div className="text-[13.5px] font-semibold">{t.title}</div>
                    <div className="mt-px text-[11px] text-ash-600">
                      {t.meta}
                    </div>
                  </div>
                  <span
                    className={cn(
                      "rounded-full px-[9px] py-1 text-[10px] font-semibold",
                      t.tagClass,
                    )}
                  >
                    {t.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute bottom-2 left-0 w-[230px] animate-float lg:-left-[18px]">
            <HeroFlashcard />
          </div>

          <div className="absolute -top-3.5 right-0 animate-float-slow">
            <div className="flex items-center gap-2 rounded-full border border-line bg-white py-[9px] pl-[11px] pr-[15px] shadow-lift">
              <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-ochre-tint">
                <Flame className="h-4 w-4 text-ochre" />
              </span>
              <div className="leading-[1.1]">
                <div className="font-mono text-base font-semibold">
                  <StreakCount to={14} />
                </div>
                <div className="text-[10px] text-ash-600">day streak</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
