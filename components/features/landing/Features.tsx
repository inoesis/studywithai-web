import {
  CalendarDays,
  Layers,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const card =
  "h-full rounded-[20px] border border-line bg-white p-6 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-lift sm:p-7";
const iconBox =
  "mb-[18px] flex h-11 w-11 items-center justify-center rounded-xl";
const title = "mb-2 font-serif text-[21px] font-semibold";
const body = "text-[15px] leading-[1.55] text-ink-soft";

const SUBJECTS = {
  physics: { label: "Physics", cls: "bg-[#E4ECFF] text-[#2A44C4]" },
  chemistry: { label: "Chemistry", cls: "bg-[#DFF6E9] text-[#1E8A57]" },
  biology: { label: "Biology", cls: "bg-[#FFE1EA] text-[#C43D68]" },
  zoology: { label: "Zoology", cls: "bg-[#FFF4CE] text-[#A9821B]" },
};

// day of month → subjects studied that day
const SCHEDULE: Record<number, (keyof typeof SUBJECTS)[]> = {
  2: ["physics"],
  4: ["chemistry"],
  6: ["biology"],
  9: ["physics", "biology"],
  11: ["chemistry"],
  13: ["zoology"],
  15: ["biology"],
  16: ["physics"],
  18: ["chemistry"],
  20: ["zoology"],
  22: ["physics"],
  23: ["biology", "zoology"],
  25: ["chemistry"],
  27: ["physics"],
  29: ["zoology"],
  30: ["biology"],
};
const TODAY = 8;
const OFFSET = 2; // the month starts on a Tuesday
const DAYS = 31;

function MiniMonth() {
  const cells = Math.ceil((OFFSET + DAYS) / 7) * 7;
  return (
    <div className="mt-auto rounded-[14px] border border-line-soft bg-paper p-3 sm:p-4">
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-ash-400 sm:gap-[7px]">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <div key={i}>{d}</div>
        ))}
      </div>
      <div className="mt-[9px] grid grid-cols-7 gap-1 sm:gap-[7px]">
        {Array.from({ length: cells }, (_, i) => {
          const day = i - OFFSET + 1;
          const inMonth = day >= 1 && day <= DAYS;
          return (
            <div
              key={i}
              className="flex min-h-[46px] flex-col gap-[3px] overflow-hidden rounded-lg px-[3px] pb-1 pt-[5px] sm:px-[5px]"
            >
              {inMonth && (
                <span
                  className={cn(
                    "text-[10.5px] font-bold leading-none",
                    day === TODAY
                      ? "flex h-[17px] w-[17px] items-center justify-center self-start rounded-full bg-cobalt text-white"
                      : cn(
                          "px-0.5 pt-0.5",
                          day < TODAY ? "text-ash-400" : "text-ash-600",
                        ),
                  )}
                >
                  {day}
                </span>
              )}
              {(SCHEDULE[day] ?? []).map((key, j) => (
                <span
                  key={key}
                  // chips appear one after another once the card scrolls in
                  style={{ transitionDelay: `${day * 30 + j * 70}ms` }}
                  className={cn(
                    "chip h-[5px] truncate rounded text-[0px] font-semibold leading-[1.3] sm:h-auto sm:px-[5px] sm:py-0.5 sm:text-[8.5px]",
                    SUBJECTS[key].cls,
                    day < TODAY && "line-through saturate-[0.6]",
                  )}
                >
                  {SUBJECTS[key].label}
                </span>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const MASTERY = [
  { subject: "Biology", pct: 82 },
  { subject: "Chem", pct: 64 },
  { subject: "History", pct: 91 },
];

export function Features() {
  return (
    <section
      id="features"
      className="mx-auto max-w-[1200px] scroll-mt-6 px-4 py-16 sm:px-6 lg:py-20"
    >
      <div className="mb-12 max-w-[640px]">
        <div
          data-reveal
          className="mb-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt"
        >
          Features
        </div>
        <h2
          data-reveal
          className="mb-4 font-serif text-[32px] font-semibold leading-[1.1] tracking-[-0.01em] sm:text-[42px]"
        >
          <span className="marker">Everything you</span> need to actually retain
          it.
        </h2>
        <p data-reveal className="text-lg leading-[1.55] text-ink-soft">
          {
            "Not another note app. A study system that plans your week, drills you at the right moment, and shows you what's stuck."
          }
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div data-reveal className="lg:row-span-2">
          <div className={cn(card, "flex flex-col sm:p-8")}>
            <div className={cn(iconBox, "bg-cobalt-tint text-cobalt")}>
              <CalendarDays className="h-[22px] w-[22px]" />
            </div>
            <h3 className="mb-2.5 font-serif text-2xl font-semibold">
              A calendar that plans itself
            </h3>
            <p className="mb-6 max-w-[440px] text-[15.5px] leading-[1.55] text-ink-soft">
              Tell us your exam date and free evenings. studywithai.co builds a
              day-by-day plan with spaced revision baked in — and reshuffles it
              the moment life gets in the way.
            </p>
            <MiniMonth />
          </div>
        </div>

        <div data-reveal>
          <div className={card}>
            <div className={cn(iconBox, "bg-mint text-navy")}>
              <Layers className="h-[22px] w-[22px]" />
            </div>
            <h3 className={title}>Notes in, flashcards out</h3>
            <p className={body}>
              Upload a PDF or lecture notes. We read them and generate
              flashcards and quizzes grounded in your own material — with the
              math rendered properly.
            </p>
          </div>
        </div>

        <div data-reveal>
          <div
            className={cn(
              card,
              "border-navy bg-navy text-paper shadow-[0_12px_28px_rgba(14,15,12,0.10)]",
            )}
          >
            <div className={cn(iconBox, "bg-ice/15 text-ice")}>
              <Sparkles className="h-[22px] w-[22px]" />
            </div>
            <h3 className={cn(title, "text-white")}>Ask Lisa anything</h3>
            <p className="text-[15px] leading-[1.55] text-ash-400">
              {
                "A tutor that's actually read your material. Ask a question, get an answer grounded in your notes — with citations back to the exact source."
              }
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div data-reveal>
          <div
            className={cn(
              card,
              "flex flex-col gap-5 sm:flex-row sm:items-center",
            )}
          >
            <div className="flex-1">
              <div className={cn(iconBox, "bg-marker text-navy")}>
                <TrendingUp className="h-[22px] w-[22px]" />
              </div>
              <h3 className={title}>{"See what you've mastered"}</h3>
              <p className={body}>
                {
                  "Mastery scores, study-time heatmaps, and a streak that's genuinely satisfying to keep."
                }
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-[7px] sm:w-[120px]">
              {MASTERY.map((m, i) => (
                <div key={m.subject} className="flex flex-col gap-[5px]">
                  <span className="text-[11px] text-ash-600">{m.subject}</span>
                  <div className="h-[7px] overflow-hidden rounded-full bg-line-soft">
                    <div
                      className="bar h-full rounded-full bg-cobalt"
                      style={
                        {
                          "--w": `${m.pct}%`,
                          transitionDelay: `${i * 100}ms`,
                        } as React.CSSProperties
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div data-reveal>
          <div
            className={cn(
              card,
              "flex flex-col gap-5 sm:flex-row sm:items-center",
            )}
          >
            <div className="flex-1">
              <div className={cn(iconBox, "bg-blush text-navy")}>
                <Users className="h-[22px] w-[22px]" />
              </div>
              <h3 className={title}>Bring a mentor along</h3>
              <p className={body}>
                Invite a tutor or teacher to follow your progress and nudge you
                toward the topics that need work.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-[9px]">
              {[
                {
                  initials: "MO",
                  name: "Ms. Okafor",
                  status: "● live",
                  avatar: "bg-cobalt-tint text-cobalt",
                  statusClass: "text-leaf",
                },
                {
                  initials: "DL",
                  name: "Dr. Lin",
                  status: "mentor",
                  avatar: "bg-mint text-navy",
                  statusClass: "text-ash-600",
                },
              ].map((m) => (
                <div
                  key={m.name}
                  className="flex items-center gap-[9px] rounded-xl border border-line-soft bg-paper px-3 py-[9px]"
                >
                  <span
                    className={cn(
                      "flex h-[26px] w-[26px] items-center justify-center rounded-full text-[11px] font-bold",
                      m.avatar,
                    )}
                  >
                    {m.initials}
                  </span>
                  <span className="text-xs font-semibold">{m.name}</span>
                  <span
                    className={cn("ml-auto pl-3 text-[10px]", m.statusClass)}
                  >
                    {m.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
