import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title: "Insights and Hiring Reports | Qore Hire" },
      {
        name: "description",
        content:
          "Reports, benchmarks, and practical guidance on IT staffing, technology hiring, and the U.S. tech labor market from the Qore Hire team.",
      },
      { property: "og:title", content: "Insights and Hiring Reports | Qore Hire" },
      { property: "og:description", content: "Reports, benchmarks, and guidance on U.S. IT staffing and hiring." },
      { property: "og:url", content: "https://qorehire.com/insights" },
    ],
    links: [{ rel: "canonical", href: "https://qorehire.com/insights" }],
  }),
  component: Insights,
});

const featured = {
  category: "Salary Guide",
  title: "2026 U.S. Technology Salary Guide",
  excerpt:
    "Base compensation, contract bill rates, and total cash trends for 42 technology roles across 20 U.S. metros. Built from our internal placement data and cross-checked against public benchmarks.",
  meta: "48-page PDF · Updated quarterly",
};

const posts = [
  {
    category: "Market Report",
    title: "Where AI and ML hiring is really happening in 2026",
    excerpt: "The demand shift from generalist ML engineers to applied AI engineers, and what employers are paying for evals, RAG, and safety experience.",
    read: "9 min read",
  },
  {
    category: "Hiring Playbook",
    title: "How to structure a contract-to-hire agreement that actually converts",
    excerpt: "The clauses, timeline, and evaluation checkpoints that separate contract-to-hire engagements that convert from ones that quietly expire.",
    read: "7 min read",
  },
  {
    category: "Benchmark",
    title: "Time to fill for senior cloud roles is up 22 percent year over year",
    excerpt: "Our placement data on senior AWS, Azure, and GCP roles, plus what the top-quartile employers are doing to move faster.",
    read: "5 min read",
  },
  {
    category: "Guide",
    title: "Cybersecurity hiring after the CISA framework updates",
    excerpt: "Which security certifications actually matter to hiring managers, and how to write a job description that does not just attract every cert holder in the country.",
    read: "8 min read",
  },
  {
    category: "For Candidates",
    title: "How to answer the systems design question without spiraling",
    excerpt: "The structure our recruiters coach candidates through before every senior-level interview loop, with examples for backend, data, and platform roles.",
    read: "11 min read",
  },
  {
    category: "Market Report",
    title: "The state of contract IT staffing in mid-market technology",
    excerpt: "Bill rate compression, extension rates, and what mid-market clients are doing differently than enterprise buyers this year.",
    read: "6 min read",
  },
];

function Insights() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Insights"
        title="Data, reports, and practical guidance for people hiring in tech."
        intro="We publish what we learn from thousands of placement conversations a year, plus quarterly salary and market data. Everything here is written by our recruiters and delivery leads, not a content agency."
      />

      <section className="py-16 bg-white">
        <div className="container-page">
          <article className="grid lg:grid-cols-12 gap-8 items-center card-surface p-0 overflow-hidden">
            <div className="lg:col-span-5 bg-gradient-to-br from-navy to-cyan-brand p-10 lg:p-14 min-h-[280px] flex flex-col justify-end text-white">
              <div className="eyebrow text-white/90">{featured.category}</div>
              <div
                className="mt-3 text-4xl leading-tight"
                style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
              >
                {featured.title}
              </div>
            </div>
            <div className="lg:col-span-7 p-8 lg:p-10">
              <div className="eyebrow">Featured</div>
              <p className="mt-3 text-lg text-ink/90">{featured.excerpt}</p>
              <p className="mt-4 text-sm text-muted-foreground">{featured.meta}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#" className="btn-primary hover:bg-[#0a2340]">Download the Guide</a>
                <span className="text-xs uppercase tracking-widest text-muted-foreground self-center">Sample content</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="py-16 bg-fog">
        <div className="container-page">
          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <h2>Latest Reports and Articles</h2>
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Sample content</span>
          </div>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((p) => (
              <article key={p.title} className="card-surface flex flex-col">
                <div className="eyebrow">{p.category}</div>
                <h3 className="mt-3">{p.title}</h3>
                <p className="mt-3 text-muted-foreground text-[15px] flex-1">{p.excerpt}</p>
                <div className="mt-5 pt-4 border-t border-border flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{p.read}</span>
                  <a href="#" className="font-semibold">Read →</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-page">
          <div className="card-surface bg-navy text-white border-navy grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="eyebrow text-cyan-brand">Monthly Digest</div>
              <h2 className="text-white mt-2">Hiring data in your inbox once a month.</h2>
              <p className="mt-3 text-white/85">
                Salary movement, in-demand skills, and short reads from our delivery team. No sales emails.
              </p>
            </div>
            <form className="flex gap-3 flex-wrap">
              <input
                type="email"
                required
                placeholder="you@company.com"
                className="flex-1 min-w-[220px] h-12 rounded-md px-4 text-ink bg-white focus:outline-none focus:ring-2 focus:ring-cyan-brand"
              />
              <button type="submit" className="btn-primary bg-cyan-brand border-cyan-brand hover:bg-white hover:text-navy">
                Subscribe
              </button>
            </form>
          </div>
          <div className="mt-6 text-center">
            <Link to="/contact" className="font-semibold">Have a hiring question instead? Talk to us →</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
