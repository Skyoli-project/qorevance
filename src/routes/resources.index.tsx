import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/resources/")({
  head: () => ({
    meta: [
      { title: "IT Career Insights & Hiring Blog | Qore Hire" },
      {
        name: "description",
        content:
          "Practical guides on tech resumes, the current IT job market, and free certifications to upskill your career. Advice from working recruiters at Qore Hire.",
      },
      { property: "og:title", content: "IT Career Insights & Hiring Blog | Qore Hire" },
      {
        property: "og:description",
        content:
          "Resume tips, IT job market trends, and free certifications you can use to move your tech career forward.",
      },
      { property: "og:url", content: "https://qorehire.com/resources" },
    ],
    links: [{ rel: "canonical", href: "https://qorehire.com/resources" }],
  }),
  component: Insights,
});

export const posts = [
  {
    slug: "resume-tips-for-tech-roles",
    title: "Resume Tips for Tech Roles That Actually Get Interviews",
    excerpt:
      "What recruiters and hiring managers actually look for on a software, cloud, or data resume, and the mistakes that get you filtered out in seconds.",
    category: "Resume & Interviews",
    read: "6 min read",
    date: "March 12, 2026",
  },
  {
    slug: "it-job-market-2026",
    title: "The 2026 IT Job Market: What's Hiring, What's Not",
    excerpt:
      "A recruiter's view of the U.S. tech hiring market this year, including which skills are heating up, which are cooling off, and where salaries are landing.",
    category: "Market Reports",
    read: "8 min read",
    date: "February 24, 2026",
  },
  {
    slug: "free-certifications-to-upskill",
    title: "Free Certifications to Upskill Your IT Career in 2026",
    excerpt:
      "A curated list of no-cost certifications from AWS, Microsoft, Google, and others that actually move the needle on your resume.",
    category: "Career Growth",
    read: "7 min read",
    date: "January 30, 2026",
  },
] as const;

function Insights() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Insights"
        title="Advice From Working Recruiters"
        intro="Straight-talk guides on tech resumes, the current IT job market, and free certifications to keep your skills sharp. Written by the people who screen for these roles every day."
      />
      <section className="py-20 bg-white">
        <div className="container-page">
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
