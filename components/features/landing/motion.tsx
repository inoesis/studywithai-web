"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  MousePointerClick,
  Repeat,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DEMO_CARDS, primaryBtn } from "./content";

const reducedMotion = () =>
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// An attribute, not a class: React rewrites className when a class changes
// (e.g. on hot reload), which used to wipe the revealed state and hide the element.
const reveal = (el: Element) => el.setAttribute("data-reveal", "in");

/** Fades in every [data-reveal] element as it scrolls into view. */
export function RevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach(reveal);
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            reveal(e.target);
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/** The highlighted word in the hero headline: Exam → Study → Semester. */
export function RotatingWord({ words }: { words: string[] }) {
  const [tick, setTick] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (reducedMotion()) return;
    let swap: ReturnType<typeof setTimeout>;
    const timer = setInterval(() => {
      setLeaving(true);
      swap = setTimeout(() => {
        setTick((t) => t + 1);
        setLeaving(false);
      }, 300);
    }, 2200);
    return () => {
      clearInterval(timer);
      clearTimeout(swap);
    };
  }, []);

  return (
    <span
      key={tick}
      className={cn(
        "inline-block transition-[opacity,transform] duration-300",
        leaving && "-translate-y-2 opacity-0",
        tick > 0 && !leaving && "animate-word-in",
      )}
    >
      {words[tick % words.length]}
    </span>
  );
}

/** Counts 0 → `to` on load. Renders `to` on the server so it is right without JS. */
export function StreakCount({ to }: { to: number }) {
  const [n, setN] = useState(to);

  useEffect(() => {
    if (reducedMotion()) return;
    let v = 0;
    setN(0);
    const timer = setInterval(() => {
      v += 1;
      setN(v);
      if (v >= to) clearInterval(timer);
    }, 55);
    return () => clearInterval(timer);
  }, [to]);

  return <>{n}</>;
}

const label = "text-[10px] font-semibold uppercase tracking-[0.12em]";

/** Small floating flashcard in the hero: flips by itself, or on tap. */
export function HeroFlashcard() {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (reducedMotion()) return;
    const timer = setInterval(() => setFlipped((f) => !f), 3400);
    return () => clearInterval(timer);
  }, []);

  return (
    <button
      type="button"
      aria-pressed={flipped}
      onClick={() => setFlipped((f) => !f)}
      className="flashcard-scene block h-[132px] w-full text-left"
    >
      <span className={cn("flashcard-inner block", flipped && "flipped")}>
        <span className="flashcard-face flex flex-col justify-between rounded-[14px] border border-line bg-white p-4 shadow-lift">
          <span className={cn(label, "text-cobalt")}>Flashcard · front</span>
          <span className="font-serif text-base font-semibold leading-snug">
            What powers the electron transport chain?
          </span>
          <span className="flex items-center gap-1.5 text-[11px] text-ash-600">
            <Repeat className="h-3 w-3" /> tap to flip
          </span>
        </span>
        <span className="flashcard-face flashcard-back flex flex-col justify-between rounded-[14px] bg-navy p-4 text-paper shadow-lift">
          <span className={cn(label, "text-ice")}>Answer</span>
          <span className="font-serif text-[15px] font-medium leading-snug">
            A proton gradient across the inner mitochondrial membrane.
          </span>
          <span className="flex items-center gap-1.5 text-[11px] text-mint">
            <Check className="h-3 w-3" /> got it
          </span>
        </span>
      </span>
    </button>
  );
}

/** "Try it" flashcard: click to flip, Prev / Next to change card. */
export function FlashcardDemo() {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const pending = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(pending.current), []);

  const card = DEMO_CARDS[idx];
  const total = DEMO_CARDS.length;

  const goTo = (n: number) => {
    clearTimeout(pending.current);
    if (!flipped) return setIdx(n);
    // Turn the card back first, then swap the text once the answer is hidden.
    setFlipped(false);
    pending.current = setTimeout(() => setIdx(n), 360);
  };

  return (
    <>
      <button
        type="button"
        aria-pressed={flipped}
        onClick={() => setFlipped((f) => !f)}
        className="flashcard-scene mx-auto block h-[230px] w-full max-w-[420px] text-left"
      >
        <span className={cn("flashcard-inner block", flipped && "flipped")}>
          <span className="flashcard-face flex flex-col justify-between rounded-[18px] border-[1.5px] border-ink bg-white p-6 shadow-sticker">
            <span className="flex items-center justify-between">
              <span className={cn(label, "text-cobalt")}>
                {card.subject} · card {idx + 1} of {total}
              </span>
              <Bookmark className="h-4 w-4 text-ash-400" aria-hidden />
            </span>
            <span className="text-center font-serif text-xl font-semibold leading-snug sm:text-2xl">
              {card.q}
            </span>
            <span className="flex items-center justify-center gap-1.5 text-[13px] text-ash-600">
              <MousePointerClick className="h-3.5 w-3.5" /> Click the card to
              reveal the answer
            </span>
          </span>
          <span className="flashcard-face flashcard-back flex flex-col justify-between rounded-[18px] bg-cobalt p-6 text-white shadow-[0_12px_28px_rgba(41,50,236,0.28)]">
            <span className={cn(label, "text-ice")}>Answer</span>
            <span className="text-center font-serif text-lg font-medium leading-snug sm:text-[22px]">
              {card.a}
            </span>
            <span className="flex justify-center gap-2.5 text-xs font-semibold">
              <span className="rounded-full bg-white/15 px-3.5 py-[7px]">
                Again
              </span>
              <span className="rounded-full bg-white px-3.5 py-[7px] text-cobalt">
                Got it
              </span>
            </span>
          </span>
        </span>
      </button>

      <div className="mt-5 flex items-center justify-center gap-3.5">
        <button
          type="button"
          aria-label="Previous card"
          disabled={idx === 0}
          onClick={() => goTo(idx - 1)}
          className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-ash-500 hover:shadow-soft disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-[17px] w-[17px]" />
        </button>
        <span className="min-w-[52px] text-center font-mono text-[13px] text-ash-600">
          {idx + 1} / {total}
        </span>
        <button
          type="button"
          onClick={() => goTo((idx + 1) % total)}
          className={cn(primaryBtn, "h-[38px] rounded-full px-[18px] text-sm")}
        >
          Next card <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </>
  );
}
