import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "studywithai.co",
  description:
    "studywithai.co turns your notes into a spaced-repetition plan: flashcards, quizzes, and a calendar that tells you exactly what to review, and when.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
