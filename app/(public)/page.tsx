import type { Metadata } from "next";
import { Features } from "@/components/features/landing/Features";
import { Hero } from "@/components/features/landing/Hero";
import { RevealObserver } from "@/components/features/landing/motion";
import {
  Demo,
  Faq,
  FinalCta,
  HowItWorks,
  LogoStrip,
  Marketplace,
  Testimonials,
} from "@/components/features/landing/Sections";

export const metadata: Metadata = {
  title: "studywithai.co — your exam, planned to the day",
  description:
    "studywithai.co turns your notes into a spaced-repetition plan: flashcards, quizzes, and a calendar that tells you exactly what to review, and when.",
  alternates: { canonical: "/" },
};

// Without JavaScript nothing marks elements as revealed, so show everything.
const noScriptCss =
  ".landing [data-reveal],.landing .chip{opacity:1!important;transform:none!important}.landing .bar{width:var(--w)!important}";

export default function HomePage() {
  return (
    <>
      <noscript>
        <style>{noScriptCss}</style>
      </noscript>
      <Hero />
      <LogoStrip />
      <Features />
      <HowItWorks />
      <Demo />
      <Testimonials />
      <Marketplace />
      <Faq />
      <FinalCta />
      {/* Here, not in the layout: it must re-scan [data-reveal] each time the home page mounts */}
      <RevealObserver />
    </>
  );
}
