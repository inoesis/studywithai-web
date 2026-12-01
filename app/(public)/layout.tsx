import { IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";
import "./landing.css";
import { cn } from "@/lib/utils";
import { LandingNav } from "@/components/features/landing/LandingNav";
import { Footer } from "@/components/features/landing/Sections";

// IBM Plex for the whole site, via --font-sans / --font-serif / --font-mono (tailwind.config.ts).
const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});
const serif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-serif",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-mono",
  preload: false,
});

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        sans.variable,
        serif.variable,
        mono.variable,
        "landing min-h-screen overflow-x-clip bg-paper font-sans text-ink antialiased",
      )}
    >
      <LandingNav />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
