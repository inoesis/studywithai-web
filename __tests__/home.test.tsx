import { fireEvent, render, screen, within } from "@testing-library/react";
import HomePage from "@/app/(public)/page";
import PublicLayout from "@/app/(public)/layout";

describe("HomePage (landing)", () => {
  beforeEach(() => {
    render(
      <PublicLayout>
        <HomePage />
      </PublicLayout>,
    );
  });

  it("renders every section", () => {
    for (const id of [
      "top",
      "features",
      "how",
      "demo",
      "marketplace",
      "faq",
      "cta",
    ]) {
      expect(document.getElementById(id)).toBeInTheDocument();
    }
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /planned to the day/i,
    );
    const footer = within(screen.getByRole("contentinfo"));
    for (const t of [
      "Product",
      "Company",
      "Legal",
      "Careers",
      "Privacy",
      "Instagram",
    ]) {
      expect(footer.getByText(t)).toBeInTheDocument();
    }
  });

  it("sends sign-up and log-in clicks to the app", () => {
    const signups = screen.getAllByRole("link", {
      name: /start a study plan/i,
    });
    expect(signups).toHaveLength(3); // nav, hero, final CTA
    // Absolute: the app is on its own origin (NEXT_PUBLIC_APP_URL, set in jest.config.js).
    signups.forEach((a) =>
      expect(a).toHaveAttribute("href", "https://app.test/signup"),
    );
    expect(screen.getByRole("link", { name: /log in/i })).toHaveAttribute(
      "href",
      "https://app.test/login",
    );
  });

  it("links to the public pages from the nav and footer", () => {
    const nav = within(screen.getByRole("navigation", { name: "Main" }));
    expect(nav.getByRole("link", { name: "Pricing" })).toHaveAttribute(
      "href",
      "/pricing",
    );
    const footer = within(screen.getByRole("contentinfo"));
    for (const [name, href] of [
      ["Pricing", "/pricing"],
      ["About", "/about"],
      ["Blog", "/blog"],
      ["Contact", "/contact"],
    ]) {
      expect(footer.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });

  it("has no dead links", () => {
    screen.getAllByRole("link").forEach((a) => {
      const href = a.getAttribute("href") ?? "";
      expect(href).not.toBe("#");
      if (href.startsWith("#")) {
        expect(document.getElementById(href.slice(1))).toBeInTheDocument();
      }
    });
  });

  it("flips the demo flashcard and steps through the cards", () => {
    const demo = within(document.getElementById("demo")!);
    const card = demo.getByRole("button", { name: /where is atp produced/i });
    expect(card).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(card);
    expect(card).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(card);

    expect(demo.getByRole("button", { name: /previous card/i })).toBeDisabled();
    fireEvent.click(demo.getByRole("button", { name: /next card/i }));
    expect(demo.getByText("2 / 3")).toBeInTheDocument();
    expect(demo.getByText(/alkene to an alkane/i)).toBeInTheDocument();
    fireEvent.click(demo.getByRole("button", { name: /next card/i }));
    fireEvent.click(demo.getByRole("button", { name: /next card/i }));
    expect(demo.getByText("1 / 3")).toBeInTheDocument(); // wraps round
  });

  it("opens one FAQ answer at a time", () => {
    const q1 = screen.getByRole("button", { name: /upload my own notes/i });
    const q2 = screen.getByRole("button", { name: /fall behind/i });
    expect(q1).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(q1);
    expect(q1).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(/most students do a mix of both/i)).toBeVisible();
    fireEvent.click(q2);
    expect(q2).toHaveAttribute("aria-expanded", "true");
    expect(q1).toHaveAttribute("aria-expanded", "false");
  });

  it("shows the social proof and full marketplace cards", () => {
    expect(screen.getByText(/used by students at/i)).toBeInTheDocument();
    expect(screen.getByText("Stanford")).toBeInTheDocument();
    expect(screen.getByText(/loved by students/i)).toBeInTheDocument();
    expect(screen.getByText("Maya A.")).toBeInTheDocument();

    const market = within(document.getElementById("marketplace")!);
    expect(market.getByText("CUET UG, domain + general")).toBeInTheDocument();
    expect(market.getByText("by N. Sharma · 120 topics")).toBeInTheDocument();
    expect(market.getByText("33k enrolled")).toBeInTheDocument();
    expect(market.getAllByRole("link", { name: /^enroll/i })).toHaveLength(9);
  });

  it("uses the product name studywithai.co", () => {
    expect(screen.getAllByText(/studywithai\.co/).length).toBeGreaterThan(2);
    // the old name never appears without the .co (the footer wordmark is StudyWithAI.co)
    expect(screen.queryByText(/StudyWithAI(?!\.co)/)).not.toBeInTheDocument();
  });
});
