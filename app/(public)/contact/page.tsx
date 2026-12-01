import type { Metadata } from "next";
import { PageHeader } from "@/components/features/landing/PageHeader";
import { ContactForm } from "@/components/features/landing/ContactForm";

export const metadata: Metadata = {
  title: "Contact — studywithai.co",
  description:
    "Questions about studywithai.co, pricing, or publishing a planner? Send us a message and we'll get back to you.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        title="Get in touch"
        intro="Questions about studywithai.co, pricing, or publishing a planner? Send us a message and we'll reply by email."
      />
      <section className="mx-auto max-w-[640px] px-4 pb-16 sm:px-6 lg:pb-20">
        <div className="relative rounded-[18px] border border-line bg-white p-6 shadow-card sm:p-8">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
