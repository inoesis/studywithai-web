import type { Metadata } from "next";
import Link from "next/link";
import { APP_URL } from "@/lib/site";
import { connection } from "next/server";
import { cn } from "@/lib/utils";
import { publicQuery } from "@/lib/graphql/public";
import { PUBLIC_CREDIT_PACKAGES } from "@/lib/graphql/queries/billing";
import { PageHeader } from "@/components/features/landing/PageHeader";
import { primaryBtn } from "@/components/features/landing/content";
import { section } from "@/components/features/landing/Sections";

export const metadata: Metadata = {
  title: "Pricing — studywithai.co",
  description:
    "Free to start, no card required. Buy study credits only when you need AI-generated plans, flashcards and quizzes.",
  alternates: { canonical: "/pricing" },
};

interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  priceCents: number;
  pricePerCredit: number;
  savingsPercent: number;
  isPopular: boolean;
}

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

async function getPackages(): Promise<CreditPackage[] | null> {
  try {
    const data = await publicQuery<{ creditPackages: CreditPackage[] }>(
      PUBLIC_CREDIT_PACKAGES,
    );
    return data.creditPackages;
  } catch {
    return null;
  }
}

export default async function PricingPage() {
  // Render on request so the build never needs the API; the query itself is cached 5 min.
  await connection();
  const packages = await getPackages();

  return (
    <>
      <PageHeader
        label="Pricing"
        title={
          <>
            Pay for what you <span className="marker">study.</span>
          </>
        }
        intro="Free to start, no card required. Credits pay for AI generation: study plans, flashcards and quizzes made from your notes. Buy a pack when you need more."
      />
      <section className={cn(section, "pt-0 lg:pt-0")}>
        {packages?.length ? (
          <div className="mx-auto grid max-w-[1000px] gap-5 md:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                data-testid={`package-${pkg.id}`}
                className={cn(
                  "relative flex flex-col items-center rounded-[18px] border bg-white px-6 pb-7 pt-9 text-center shadow-card",
                  pkg.isPopular ? "border-cobalt shadow-lift" : "border-line",
                )}
              >
                {pkg.isPopular && (
                  <span className="absolute -top-3 rounded-full bg-cobalt px-3 py-1 text-xs font-semibold text-white">
                    Most popular
                  </span>
                )}
                <h2 className="mb-2 font-serif text-[22px] font-semibold">
                  {pkg.name}
                </h2>
                <p className="mb-1 text-[40px] font-semibold leading-none tracking-[-0.02em]">
                  {usd.format(pkg.priceCents / 100)}
                </p>
                <p className="mb-1 text-[15px] font-medium">
                  {pkg.credits} credits
                </p>
                <p className="mb-4 text-sm text-ash-600">
                  {usd.format(pkg.pricePerCredit)} per credit
                </p>
                {pkg.savingsPercent ? (
                  <span className="mb-4 rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold text-navy">
                    Save {pkg.savingsPercent}%
                  </span>
                ) : null}
                <Link
                  href={`${APP_URL}/signup`}
                  className={cn(
                    primaryBtn,
                    "mt-auto w-full justify-center rounded-[10px] px-5 py-3 text-[15px]",
                  )}
                >
                  Get started
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <p className="mx-auto max-w-[560px] rounded-[14px] border border-line bg-white px-6 py-5 text-center text-ink-soft">
            We couldn&apos;t load prices right now. Please refresh in a minute,
            or{" "}
            <Link href={`${APP_URL}/signup`} className="font-semibold text-cobalt">
              start free
            </Link>{" "}
            and buy credits later.
          </p>
        )}
      </section>
    </>
  );
}
