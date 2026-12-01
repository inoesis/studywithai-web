import { cn } from "@/lib/utils";
import { eyebrow } from "./Sections";

/** Top of every public sub-page (pricing, about, blog, contact). */
export function PageHeader({
  label,
  title,
  intro,
}: {
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
}) {
  return (
    <header className="mx-auto max-w-[760px] px-4 pb-10 pt-16 text-center sm:px-6 lg:pt-20">
      <div className={cn(eyebrow, "text-cobalt")}>{label}</div>
      <h1 className="mb-4 font-serif text-[34px] font-semibold leading-[1.1] tracking-[-0.01em] sm:text-[48px]">
        {title}
      </h1>
      {intro && <p className="text-lg leading-[1.55] text-ink-soft">{intro}</p>}
    </header>
  );
}
