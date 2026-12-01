import { fireEvent, render, screen, within } from "@testing-library/react";
import PricingPage from "@/app/(public)/pricing/page";
import AboutPage from "@/app/(public)/about/page";
import BlogPage from "@/app/(public)/blog/page";
import BlogPostPage, {
  generateStaticParams,
} from "@/app/(public)/blog/[slug]/page";
import ContactPage from "@/app/(public)/contact/page";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import HomePage from "@/app/(public)/page";
import { LandingNav } from "@/components/features/landing/LandingNav";
import { getPosts, parsePost } from "@/lib/blog";

jest.mock("next/server", () => ({ connection: jest.fn() }));

// Origins come from jest.config.js; nothing may point at a hard-coded domain.
const SITE = "https://site.test";
const APP = "https://app.test";
const API = "https://api.test";

const PACKAGES = [
  {
    id: "a",
    name: "Starter",
    credits: 100,
    priceCents: 999,
    pricePerCredit: 0.1,
    savingsPercent: null,
    isPopular: false,
  },
  {
    id: "b",
    name: "Popular",
    credits: 500,
    priceCents: 3999,
    pricePerCredit: 0.08,
    savingsPercent: 20,
    isPopular: true,
  },
];

describe("Pricing page", () => {
  it("shows the real credit packages from the API, without auth", async () => {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ data: { creditPackages: PACKAGES } }),
    });
    global.fetch = fetchMock;

    render(await PricingPage());

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${API}/graphql`);
    expect(JSON.parse(init.body).query).toMatch(/creditPackages/);
    expect(init.headers).not.toHaveProperty("Authorization");

    const popular = within(screen.getByTestId("package-b"));
    expect(popular.getByText("$39.99")).toBeInTheDocument();
    expect(popular.getByText("500 credits")).toBeInTheDocument();
    expect(popular.getByText("Save 20%")).toBeInTheDocument();
    expect(popular.getByText(/most popular/i)).toBeInTheDocument();
    const starter = within(screen.getByTestId("package-a"));
    expect(starter.getByText("$9.99")).toBeInTheDocument();
    expect(starter.queryByText(/save/i)).not.toBeInTheDocument();
    screen
      .getAllByRole("link", { name: /get started/i })
      .forEach((a) =>
        expect(a).toHaveAttribute("href", `${APP}/signup`),
      );
  });

  it("says prices are unavailable when the API fails", async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error("down"));
    render(await PricingPage());
    expect(screen.getByText(/couldn't load prices/i)).toBeInTheDocument();
  });

  it("treats a GraphQL error as a failure", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ errors: [{ message: "boom" }] }),
    });
    render(await PricingPage());
    expect(screen.getByText(/couldn't load prices/i)).toBeInTheDocument();
  });
});

describe("About page", () => {
  it("renders a heading and a sign-up link", () => {
    render(<AboutPage />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /start a study plan/i }),
    ).toHaveAttribute("href", `${APP}/signup`);
  });
});

describe("Links into the app", () => {
  it("sends Log in, Sign up and Marketplace to the app origin", () => {
    render(<LandingNav />);
    expect(screen.getByRole("link", { name: /log in/i })).toHaveAttribute(
      "href",
      `${APP}/login`,
    );
    render(<HomePage />);
    const hrefs = screen
      .getAllByRole("link")
      .map((a) => a.getAttribute("href") ?? "");
    expect(hrefs).toContain(`${APP}/signup`);
    expect(hrefs).toContain(`${APP}/marketplace`);
    // Every app route is absolute: a relative /login would 404 on the public site.
    expect(
      hrefs.filter((h) => /^\/(login|signup|marketplace|dashboard)/.test(h)),
    ).toEqual([]);
  });
});

describe("Environment", () => {
  it.each([
    "NEXT_PUBLIC_SITE_URL",
    "NEXT_PUBLIC_APP_URL",
    "NEXT_PUBLIC_API_URL",
  ])("refuses to start without %s", (name) => {
    const saved = process.env[name];
    delete process.env[name];
    try {
      jest.isolateModules(() => {
        expect(() => require("@/lib/site")).toThrow(name);
      });
    } finally {
      process.env[name] = saved;
    }
  });
});

describe("Blog", () => {
  it("lists every post, newest first, linking to its page", () => {
    const posts = getPosts();
    expect(posts.length).toBeGreaterThan(0);
    render(<BlogPage />);
    posts.forEach((p) =>
      expect(screen.getByRole("link", { name: p.title })).toHaveAttribute(
        "href",
        `/blog/${p.slug}`,
      ),
    );
    const dates = posts.map((p) => p.date);
    expect([...dates].sort().reverse()).toEqual(dates);
  });

  it("renders a post and prebuilds every slug", async () => {
    const [post] = getPosts();
    expect(await generateStaticParams()).toContainEqual({ slug: post.slug });
    render(
      await BlogPostPage({ params: Promise.resolve({ slug: post.slug }) }),
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      post.title,
    );
    expect(screen.getByRole("article")).not.toBeEmptyDOMElement();
  });

  it("404s an unknown slug", async () => {
    await expect(
      BlogPostPage({ params: Promise.resolve({ slug: "nope" }) }),
    ).rejects.toThrow();
  });

  it("parses front matter and Markdown, and rejects a post without it", () => {
    const p = parsePost(
      "x",
      "---\r\ntitle: Hi: there\r\ndescription: D\r\ndate: 2026-01-02\r\n---\r\n# H\n\nbody",
    );
    expect(p).toMatchObject({
      slug: "x",
      title: "Hi: there",
      date: "2026-01-02",
    });
    expect(p.html).toContain("# H\n\nbody"); // marked is a pass-through mock in Jest (ESM-only); e2e checks real HTML
    expect(() => parsePost("y", "# no front matter")).toThrow(/y\.md/);
    expect(() => parsePost("z", "---\ntitle: T\n---\nbody")).toThrow(
      /description/,
    );
  });
});

describe("Contact page", () => {
  const fill = () => {
    fireEvent.change(screen.getByLabelText(/^name/i), {
      target: { value: "Asha" },
    });
    fireEvent.change(screen.getByLabelText(/^email/i), {
      target: { value: "asha@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/^message/i), {
      target: { value: "Hello there, I have a question." },
    });
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
  };

  const reply = (body: unknown) =>
    (global.fetch = jest
      .fn()
      .mockResolvedValue({ ok: true, json: async () => body }));

  it("sends the message to the API and thanks the visitor", async () => {
    const fetchMock = reply({ data: { sendContactMessage: true } });
    render(<ContactPage />);
    fill();
    expect(await screen.findByText(/thanks/i)).toBeInTheDocument();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${API}/graphql`);
    expect(init.headers).not.toHaveProperty("Authorization");
    const body = JSON.parse(init.body);
    expect(body.query).toMatch(/sendContactMessage\(input: \$input\)/);
    expect(body.variables).toEqual({
      input: {
        name: "Asha",
        email: "asha@example.com",
        message: "Hello there, I have a question.",
        website: "",
      },
    });
  });

  it("shows the API's error, e.g. the rate limit", async () => {
    reply({ errors: [{ message: "Too many messages. Try again later." }] });
    render(<ContactPage />);
    fill();
    expect(await screen.findByRole("alert")).toHaveTextContent(
      /too many messages/i,
    );
  });

  it("shows a generic error on a network failure", async () => {
    global.fetch = jest.fn().mockRejectedValue(new TypeError("fetch failed"));
    render(<ContactPage />);
    fill();
    expect(await screen.findByRole("alert")).toHaveTextContent(
      /something went wrong/i,
    );
  });
});

describe("SEO", () => {
  it("lists the public pages and every blog post in the sitemap", () => {
    const urls = sitemap().map((e) => e.url);
    for (const p of ["", "/pricing", "/about", "/blog", "/contact"]) {
      expect(urls).toContain(`${SITE}${p}`);
    }
    getPosts().forEach((p) =>
      expect(urls).toContain(`${SITE}/blog/${p.slug}`),
    );
  });

  it("points crawlers at the sitemap", () => {
    expect(robots().sitemap).toBe(`${SITE}/sitemap.xml`);
  });
});
