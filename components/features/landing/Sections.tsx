import Image from "next/image";
import Link from "next/link";
import { APP_URL } from "@/lib/site";
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  GraduationCap,
  Repeat,
  Star,
  StarHalf,
  Upload,
  Users,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import logoLight from "@/public/landing/logo-light.png";
import { cn } from "@/lib/utils";
import {
  FAQS,
  FOOTER_COLUMNS,
  PLANNERS,
  SOCIALS,
  TESTIMONIALS,
  UNIVERSITIES,
} from "./content";
import { FlashcardDemo } from "./motion";

export const eyebrow =
  "mb-3.5 text-[11px] font-semibold uppercase tracking-[0.12em]";
export const h2 =
  "font-serif text-[30px] font-semibold leading-[1.12] tracking-[-0.01em] sm:text-[40px]";

// Every section shares one vertical rhythm; nav links land just under the nav.
export const section = "mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-20";
const anchor = "scroll-mt-6";

export function LogoStrip() {
  return (
    <section className="border-y border-line-soft bg-paper-dim">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-11 gap-y-4 px-4 py-7 sm:px-6">
        <span
          data-reveal
          className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ash-600"
        >
          Used by students at
        </span>
        <div
          data-reveal
          className="flex flex-wrap items-center justify-center gap-x-10 gap-y-2 font-serif text-[19px] font-semibold text-ash-500"
        >
          {UNIVERSITIES.map((u) => (
            <span key={u}>{u}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    icon: Upload,
    title: "Add your material",
    text: "Drop in lecture notes, a syllabus, or a PDF. We read it, extract the structure, and figure out what matters.",
  },
  {
    icon: CalendarCheck,
    title: "Get your plan",
    text: "Every topic is scheduled across your week with spaced revision, sized to the hours you actually have.",
  },
  {
    icon: GraduationCap,
    title: "Study & recall",
    text: "Learn, flip flashcards, take a quiz. Watch your mastery climb and your streak grow, one session at a time.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className={cn(anchor, "bg-navy text-paper")}>
      <div className={section}>
        <div className="mb-12 max-w-[620px]">
          <div data-reveal className={cn(eyebrow, "text-ice")}>
            How it works
          </div>
          <h2
            data-reveal
            className="font-sans text-[34px] font-medium leading-[1.05] tracking-[-0.015em] text-white sm:text-[52px]"
          >
            From a pile of notes
            <br />
            to a <span className="marker">plan in minutes.</span>
          </h2>
        </div>
        <div className="grid gap-7 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div
              key={s.title}
              data-reveal
              className="border-t border-white/15 pt-6"
            >
              <div className="mb-[22px] font-mono text-[13px] text-ice">
                0{i + 1}
              </div>
              <div className="mb-[18px] flex h-[46px] w-[46px] items-center justify-center rounded-xl bg-white/10">
                <s.icon className="h-[22px] w-[22px] text-white" />
              </div>
              <h3 className="mb-2.5 font-serif text-[22px] font-semibold text-white">
                {s.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-ash-400">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const DEMO_POINTS = [
  {
    icon: Repeat,
    title: "Spaced repetition, automatic",
    text: "Cards resurface right before you'd forget them.",
  },
  {
    icon: Clock,
    title: "Sized to your day",
    text: "Busy Thursday? The plan shrinks to fit it.",
  },
];

export function Demo() {
  return (
    <section
      id="demo"
      className={cn(
        section,
        "grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16",
      )}
    >
      <div>
        <div data-reveal className={cn(eyebrow, "text-cobalt")}>
          Try it
        </div>
        <h2 data-reveal className={cn(h2, "mb-[18px]")}>
          This is what a
          <br />
          <span className="marker">Tuesday looks like.</span>
        </h2>
        <p
          data-reveal
          className="mb-7 max-w-[420px] text-lg leading-[1.55] text-ink-soft"
        >
          {
            "A short, honest to-do list — not a wall of everything at once. Flip a card. Take the quiz. Mark it done. That's the whole loop."
          }
        </p>
        <div data-reveal className="flex flex-col gap-4">
          {DEMO_POINTS.map((p) => (
            <div key={p.title} className="flex items-start gap-[13px]">
              <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-lg bg-cobalt-tint text-cobalt">
                <p.icon className="h-[15px] w-[15px]" />
              </span>
              <div>
                <div className="text-[15.5px] font-semibold">{p.title}</div>
                <div className="text-sm leading-normal text-ash-600">
                  {p.text}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        data-reveal
        className="rounded-3xl border border-line-soft bg-paper p-5 sm:p-8"
        style={{
          backgroundImage:
            "radial-gradient(rgba(14,15,12,0.05) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      >
        <FlashcardDemo />
      </div>
    </section>
  );
}

const AVATARS = [
  "bg-cobalt-tint text-cobalt",
  "bg-mint text-navy",
  "bg-blush text-navy",
];

export function Testimonials() {
  return (
    <section className="border-y border-line-soft bg-paper-dim">
      <div className={section}>
        <div data-reveal className="mx-auto mb-12 max-w-[560px] text-center">
          <div className={cn(eyebrow, "text-cobalt")}>Loved by students</div>
          <h2 className={h2}>The night-before panic, gone.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              data-reveal
              className="flex flex-col rounded-[18px] border border-line bg-white p-[26px] shadow-card"
            >
              <div
                role="img"
                aria-label={`Rated ${t.rating} out of 5`}
                className="mb-4 flex gap-0.5 text-cobalt"
              >
                {[1, 2, 3, 4, 5].map((n) =>
                  n <= t.rating ? (
                    <Star key={n} className="h-[15px] w-[15px] fill-current" />
                  ) : n - 0.5 <= t.rating ? (
                    <StarHalf
                      key={n}
                      className="h-[15px] w-[15px] fill-current"
                    />
                  ) : null,
                )}
              </div>
              <blockquote className="mb-[22px] flex-1 font-serif text-[17px] leading-normal">
                “{t.quote}”
              </blockquote>
              <figcaption className="flex items-center gap-[11px]">
                <span
                  className={cn(
                    "flex h-[38px] w-[38px] items-center justify-center rounded-full text-sm font-bold",
                    AVATARS[i % AVATARS.length],
                  )}
                >
                  {t.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </span>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-ash-600">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Marketplace() {
  return (
    <section id="marketplace" className={cn(section, anchor)}>
      <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-[560px]">
          <div data-reveal className={cn(eyebrow, "text-cobalt")}>
            Marketplace
          </div>
          <h2 data-reveal className={cn(h2, "mb-3.5")}>
            Or start from a <span className="marker">plan that works.</span>
          </h2>
          <p data-reveal className="text-lg leading-[1.55] text-ink-soft">
            Browse study planners built by top students and educators. Enroll,
            customize the schedule to your week, and go.
          </p>
        </div>
        <Link
          data-reveal
          href={`${APP_URL}/marketplace`}
          className="inline-flex items-center gap-[7px] whitespace-nowrap text-[15px] font-semibold text-cobalt hover:text-cobalt-dark"
        >
          Browse the marketplace <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {PLANNERS.map((p) => (
          <div key={p.exam} data-reveal>
            <div className="h-full overflow-hidden rounded-[18px] border border-line bg-white shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-lift">
              <div
                className="flex h-20 items-end border-b border-line-soft p-3 sm:h-[120px] sm:p-4"
                style={{
                  background: `radial-gradient(135% 135% at 8% 0%, ${p.tint}, #FBFBF7)`,
                }}
              >
                <span className="font-sans text-lg font-medium text-navy sm:text-[26px]">
                  {p.exam}
                </span>
              </div>
              <div className="p-3 sm:p-[18px]">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      "rounded-full px-[9px] py-[3px] text-[10px] font-semibold",
                      p.categoryClass,
                    )}
                  >
                    {p.category}
                  </span>
                  <span className="flex items-center gap-[3px] text-[11px] text-ash-600">
                    <Star className="h-3 w-3 fill-ochre text-ochre" />
                    {p.rating}
                  </span>
                </div>
                <h3 className="mb-1 text-sm font-semibold sm:text-base">
                  {p.title}
                </h3>
                <p className="mb-3.5 text-[12.5px] text-ash-600">
                  by {p.author} · {p.topics} topics
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-1 text-xs text-ash-600">
                    <Users className="h-[13px] w-[13px]" />
                    {p.enrolled} enrolled
                  </span>
                  <Link
                    href={`${APP_URL}/marketplace`}
                    aria-label={`Enroll in ${p.title}`}
                    className="text-[13px] font-semibold text-cobalt transition-colors hover:text-cobalt-dark"
                  >
                    Enroll
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section
      id="faq"
      className="mx-auto max-w-[880px] scroll-mt-24 px-4 pb-16 pt-2 sm:px-6 lg:pb-20"
    >
      <h2 data-reveal className={cn(h2, "mb-10 text-center sm:text-[38px]")}>
        Questions, answered.
      </h2>
      <Accordion type="single" collapsible className="flex flex-col gap-3">
        {FAQS.map((f) => (
          <AccordionItem
            key={f.q}
            value={f.q}
            data-reveal
            className="overflow-hidden rounded-[14px] border border-line bg-white data-[state=open]:border-cobalt"
          >
            <AccordionTrigger className="gap-4 px-[22px] py-5 text-left text-[17px] font-semibold text-ink hover:no-underline [&>svg]:h-[18px] [&>svg]:w-[18px] [&>svg]:text-cobalt">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="px-[22px] pb-5 text-[15px] leading-[1.6] text-ink-soft">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

export function FinalCta() {
  return (
    <section id="cta" className={cn(section, "pt-0 lg:pt-0")}>
      <div
        data-reveal
        className="relative overflow-hidden rounded-[28px] bg-cobalt px-6 py-14 text-center sm:px-12 sm:py-[72px]"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "100% 34px",
          }}
        />
        <div className="relative">
          <h2 className="mb-[18px] font-sans text-[36px] font-medium leading-[1.05] tracking-[-0.02em] text-white sm:text-[56px]">
            Ready to <span className="marker">study on a plan?</span>
          </h2>
          <p className="mx-auto mb-[34px] max-w-[520px] text-[17px] leading-normal text-ice sm:text-[19px]">
            Add your first subject and get a full week planned in minutes. Free
            to start — no card required.
          </p>
          <Link
            href={`${APP_URL}/signup`}
            className="inline-flex items-center gap-2.5 rounded-[14px] bg-white px-8 py-4 text-[17px] font-bold text-cobalt shadow-[0_12px_28px_rgba(10,14,46,0.28)] transition-transform hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-cobalt"
          >
            Start a study plan <ArrowRight className="h-[19px] w-[19px]" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function FooterItem({ label, href }: { label: string; href?: string }) {
  return href ? (
    <a href={href} className="transition-colors hover:text-white">
      {label}
    </a>
  ) : (
    <span>{label}</span>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-ash-400">
      {/* Ghost wordmark behind the columns, dipping under the copyright bar */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[96px] flex select-none md:bottom-[30px] justify-center leading-[0.8]"
      >
        <span className="whitespace-nowrap text-[clamp(48px,13.6vw,280px)] font-medium tracking-[-0.04em] text-white/[0.08]">
          StudyWithAI.co
        </span>
      </div>
      <div className="relative mx-auto grid max-w-[1200px] grid-cols-2 gap-10 px-4 pb-4 pt-20 sm:px-6 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:pb-[clamp(16px,calc(10.9vw_-_110px),115px)]">
        <div className="col-span-2 md:col-span-1">
          <Image
            src={logoLight}
            alt="studywithai.co"
            unoptimized
            className="mb-[18px] h-8 w-auto"
          />
          <p className="max-w-[280px] text-sm leading-[1.6]">
            {
              "The study companion that plans your week, drills you at the right moment, and shows you what's stuck."
            }
          </p>
        </div>
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title}>
            <div className={cn(eyebrow, "mb-4 text-ash-500")}>{col.title}</div>
            <div className="flex flex-col gap-[11px] text-sm">
              {col.items.map((item) => (
                <FooterItem key={item.label} {...item} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-5 text-[13px] text-ash-500 sm:px-6">
          <span>{"© 2026 studywithai.co. We don't sell your notes."}</span>
          <div className="flex gap-4">
            {SOCIALS.map((item) => (
              <FooterItem key={item.label} {...item} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
