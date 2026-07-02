import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/resources/")({
  head: () => ({
    meta: [
      { title: "Resources & Career Blog for IT Professionals | Qore Hire" },
      {
        name: "description",
        content:
          "Practical guides for technology professionals and hiring managers. Tech resume advice, U.S. IT job market updates, and free certifications to advance your career.",
      },
      { property: "og:title", content: "Resources & Career Blog for IT Professionals | Qore Hire" },
      {
        property: "og:description",
        content:
          "Resume advice, IT job market updates, and free certifications from the recruiting team at Qore Hire.",
      },
      { property: "og:url", content: "https://qorehire.com/resources" },
    ],
    links: [{ rel: "canonical", href: "https://qorehire.com/resources" }],
  }),
  component: Resources,
});

export const posts = [
  {
    slug: "resume-tips-for-tech-roles",
    title: "Resume Tips for Tech Roles That Actually Get Interviews",
    excerpt:
      "What recruiters and hiring managers look for on a software, cloud, or data resume, and the mistakes that get candidates filtered out in seconds.",
    category: "Resume & Interviews",
    read: "6 min read",
    date: "March 12, 2026",
  },
  {
    slug: "it-job-market-2026",
    title: "The 2026 IT Job Market: What Is Hiring and What Is Not",
    excerpt:
      "A recruiter's view of the U.S. technology hiring market this year, including which skills are in demand, which are cooling, and where salaries are landing.",
    category: "Market Reports",
    read: "8 min read",
    date: "February 24, 2026",
  },
  {
    slug: "free-certifications-to-upskill",
    title: "Free Certifications to Upskill Your IT Career in 2026",
    excerpt:
      "A curated list of no-cost certifications from AWS, Microsoft, Google, and others that meaningfully strengthen a technology resume.",
    category: "Career Growth",
    read: "7 min read",
    date: "January 30, 2026",
  },
] as const;

function Resources() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Resources"
        title="Career and Hiring Resources"
        intro="Guides and articles for technology professionals and the teams that hire them. Written by the recruiters who work these roles every day."
      />
      <section className="py-20 bg-white">
        <div className="container-page">
          <h2>Latest Articles</h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link
                  to="/resources/$slug"
                  params={{ slug: p.slug }}
                  className="card-surface block h-full hover:border-cyan-brand transition-colors"
                >
                  <div className="text-xs font-semibold uppercase tracking-widest text-cyan-brand">
                    {p.category}
                  </div>
                  <h3 className="mt-3 text-xl">{p.title}</h3>
                  <p className="mt-3 text-muted-foreground text-sm">{p.excerpt}</p>
                  <div className="mt-5 text-xs text-muted-foreground">
                    {p.date} · {p.read}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteLayout>
  );
}
