import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import type { ReactNode } from "react";

type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  read: string;
  date: string;
  content: ReactNode;
};

const posts: Record<string, Post> = {
  "resume-tips-for-tech-roles": {
    slug: "resume-tips-for-tech-roles",
    title: "Resume Tips for Tech Roles That Actually Get Interviews",
    metaTitle: "Tech Resume Tips That Get Interviews in 2026 | Qore Hire",
    description:
      "Recruiter-tested resume tips for software, cloud, data, and cybersecurity roles. What to include, what to cut, and how to get past keyword filters.",
    category: "Resume & Interviews",
    read: "6 min read",
    date: "March 12, 2026",
    content: (
      <>
        <p>
          Most tech resumes get less than ten seconds of attention on the first pass. That is not
          a knock on recruiters. It is the volume. If your resume does not make its case fast, it
          does not matter how strong your experience is.
        </p>
        <p>
          Here is what we look for when we screen resumes for software, cloud, data, and
          cybersecurity roles, and the fixes that move a resume from the "no" pile to the "call
          this person" pile.
        </p>

        <h2>1. Lead with what you actually built, not your job description</h2>
        <p>
          "Responsible for maintaining backend services" tells us nothing. "Rebuilt the payments
          API on Go and Postgres, cut p95 latency from 480ms to 90ms, and shipped to production
          in eight weeks" tells us exactly what you can do. Every bullet should have a verb, a
          system, and a result.
        </p>

        <h2>2. Put your stack where it is easy to find</h2>
        <p>
          Recruiters and applicant tracking systems both scan for keywords. Put a clean skills
          block near the top: languages, frameworks, cloud providers, databases, and tools. Then
          repeat the specific ones in the bullets where you used them. If you worked on AWS,
          say AWS in the bullet, not "cloud platform."
        </p>

        <h2>3. Cut the soft-skill fluff</h2>
        <p>
          "Team player, strong communicator, results driven." No one has ever hired anyone off
          those words. Use the space for scope and impact instead: team size, users served,
          traffic handled, dollars saved.
        </p>

        <h2>4. One page for most, two for staff-plus</h2>
        <p>
          Under ten years of experience, keep it to one page. Staff-level and above can go to
          two, but every line still has to earn its place. Nobody needs your 2011 internship.
        </p>

        <h2>5. Explain gaps and short stints in one line</h2>
        <p>
          A six-month role or a year off is not a red flag. An unexplained one is. A single
          parenthetical, "(contract)" or "(caregiving leave)", saves the recruiter from
          guessing.
        </p>

        <h2>6. Format like an engineer</h2>
        <p>
          Simple template. Real text, not images. No tables that break in ATS parsers. PDF unless
          the posting asks for a Word doc. Consistent tense, consistent punctuation. If your
          resume is sloppy, we assume your commits are too.
        </p>

        <h2>What to do next</h2>
        <p>
          Rewrite your top three bullets tonight using the verb + system + result pattern. Then
          send it to us. A recruiter will read it and tell you what a hiring manager would
          actually think.
        </p>
      </>
    ),
  },

  "it-job-market-2026": {
    slug: "it-job-market-2026",
    title: "The 2026 IT Job Market: What's Hiring, What's Not",
    metaTitle: "2026 IT Job Market Report: What's Hiring and What's Not | Qore Hire",
    description:
      "A recruiter's read of the 2026 U.S. tech hiring market. Which skills are heating up, which are cooling, and where salaries are landing across software, cloud, data, and security.",
    category: "Market Reports",
    read: "8 min read",
    date: "February 24, 2026",
    content: (
      <>
        <p>
          The tech job market in 2026 is uneven. Some skill areas have more open roles than
          qualified candidates. Others have five candidates for every job. Averages do not help
          you. What follows is what we are actually seeing in the roles we work on across the
          U.S.
        </p>

        <h2>Where hiring is strong</h2>
        <h3>AI and applied ML engineering</h3>
        <p>
          Roles that combine solid backend engineering with hands-on LLM, RAG, or model
          deployment experience are still the hardest to fill. Employers are paying a premium
          for people who have shipped AI features to real users, not just built demos.
        </p>
        <h3>Cloud and platform engineering</h3>
        <p>
          AWS and Azure platform engineers with real Terraform, Kubernetes, and CI/CD depth are
          in steady demand. FinOps and cost-optimization experience is a growing plus as
          companies push back on cloud spend.
        </p>
        <h3>Security engineering and GRC</h3>
        <p>
          Application security, cloud security, and detection engineering roles are open across
          finance, healthcare, and SaaS. GRC and compliance work tied to SOC 2, HIPAA, and PCI
          continues to grow.
        </p>
        <h3>Data engineering</h3>
        <p>
          Modern data stack experience, Snowflake, Databricks, dbt, Airflow, still pulls strong
          offers, especially when paired with streaming or real-time analytics work.
        </p>

        <h2>Where hiring has cooled</h2>
        <p>
          Generalist front-end roles without a specialty are more competitive than they were a
          year ago. Entry-level developer hiring is still slow at big companies, though mid-market
          employers are more open. Pure Scrum Master and PM-only roles without technical depth
          are harder to place.
        </p>

        <h2>Where salaries are landing</h2>
        <p>
          Ranges vary by market and clearance, but in most U.S. metros this year we are seeing:
        </p>
        <ul>
          <li>Mid-level software engineers: roughly $120k to $160k base.</li>
          <li>Senior software and platform engineers: roughly $160k to $210k base.</li>
          <li>Staff and principal: $210k and up, often with meaningful equity.</li>
          <li>Cloud and security engineers: a 5 to 15 percent premium over generalist SWE at the same level.</li>
          <li>Contract rates for senior specialists: $85 to $140 per hour W2, more for 1099.</li>
        </ul>
        <p>These are directional numbers, not a promise. Real offers depend on the role, the company, and the market.</p>

        <h2>What this means for you</h2>
        <p>
          If you are hiring, expect competition on AI, cloud, and security roles and plan a
          faster interview loop. If you are job searching, lean into a specific specialty and
          quantify what you have shipped. Generic profiles are getting lost.
        </p>
        <p>
          Want to talk through your specific role or search? Reach out and a recruiter will give
          you a straight read on where you stand.
        </p>
      </>
    ),
  },

  "free-certifications-to-upskill": {
    slug: "free-certifications-to-upskill",
    title: "Free Certifications to Upskill Your IT Career in 2026",
    metaTitle: "Best Free IT Certifications to Upskill in 2026 | Qore Hire",
    description:
      "The free IT certifications worth your time in 2026. AWS, Microsoft, Google Cloud, security, and data credentials that actually strengthen your resume.",
    category: "Career Growth",
    read: "7 min read",
    date: "January 30, 2026",
    content: (
      <>
        <p>
          Certifications will not get you hired on their own, but the right ones open doors,
          especially when you are moving into cloud, security, or data. These are the free (or
          effectively free) options we see making a real difference on resumes we screen.
        </p>

        <h2>Cloud fundamentals</h2>
        <h3>AWS Cloud Quest and AWS Skill Builder</h3>
        <p>
          AWS offers a free tier of Skill Builder with hundreds of hours of training and
          hands-on labs, including the Cloud Practitioner learning path. Great starting point
          before you sit for the paid certification exam.
        </p>
        <h3>Microsoft Learn</h3>
        <p>
          Microsoft Learn is entirely free and maps directly to the Azure Fundamentals (AZ-900),
          Data Fundamentals (DP-900), and AI Fundamentals (AI-900) exams. The learning content
          costs nothing; only the exam has a fee, and Microsoft periodically offers vouchers
          through virtual events.
        </p>
        <h3>Google Cloud Skills Boost</h3>
        <p>
          Google Cloud runs regular free-access campaigns for Skills Boost, including the
          Digital Leader and Cloud Engineer learning paths. Sign up for their newsletter and
          jump on the free-month promotions.
        </p>

        <h2>Security</h2>
        <h3>ISC2 Certified in Cybersecurity (CC)</h3>
        <p>
          ISC2 has been running the "One Million Certified in Cybersecurity" program with free
          training and a free exam voucher. If you are trying to break into security, this is
          one of the most credible entry-level credentials you can get for zero dollars.
        </p>
        <h3>TryHackMe and HackTheBox free tiers</h3>
        <p>
          Not certifications, but hands-on lab time that shows up in interviews. Do the free
          rooms, then link your profile on your resume.
        </p>

        <h2>Data and AI</h2>
        <h3>Databricks Academy</h3>
        <p>
          Free self-paced training on the Lakehouse platform, including a free Data Engineer
          Associate path. Certification exams are paid, but the learning content and hands-on
          labs are free.
        </p>
        <h3>DeepLearning.AI short courses</h3>
        <p>
          Free short courses on LLMs, RAG, agents, and prompt engineering, taught by Andrew Ng
          and partners like OpenAI and Anthropic. Add them to your resume as coursework, not as
          certifications.
        </p>

        <h2>General developer skills</h2>
        <h3>freeCodeCamp certifications</h3>
        <p>
          Free, project-based certifications in responsive web design, JavaScript, front-end
          libraries, and data analysis with Python. Best for career switchers and juniors
          building a portfolio.
        </p>
        <h3>Harvard CS50x</h3>
        <p>
          Free on edX. A serious computer science foundation that consistently impresses hiring
          managers when candidates finish it and can talk about the projects.
        </p>

        <h2>How to actually use them</h2>
        <p>
          Pick one credential aligned to the role you want next. Finish it. Put it under a
          dedicated "Certifications" section on your resume with the issue date. Then reference
          it in a bullet that shows how you applied the skill. A certification you can talk
          about is worth ten you just listed.
        </p>
      </>
    ),
  },
};

export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => {
    const post = posts[params.slug];
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Article not found | Qore Hire" }, { name: "robots", content: "noindex" }] };
    }
    const { post } = loaderData;
    const url = `https://qorehire.com/insights/${post.slug}`;
    return {
      meta: [
        { title: post.metaTitle },
        { name: "description", content: post.description },
        { property: "og:title", content: post.metaTitle },
        { property: "og:description", content: post.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: PostPage,
  notFoundComponent: () => (
    <SiteLayout>
      <PageHero title="Article not found" intro="That article does not exist or has moved." />
      <div className="container-page py-12">
        <Link to="/insights" className="btn-primary hover:bg-[#0a2340]">Back to Insights</Link>
      </div>
    </SiteLayout>
  ),
});

function PostPage() {
  const { post } = Route.useLoaderData();
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Organization", name: "Qore Hire" },
    publisher: { "@type": "Organization", name: "Qore Hire" },
    mainEntityOfPage: `https://qorehire.com/insights/${post.slug}`,
  };
  return (
    <SiteLayout>
      <PageHero eyebrow={post.category} title={post.title} intro={post.description}>
        <div className="text-sm text-muted-foreground">{post.date} · {post.read}</div>
      </PageHero>
      <article className="py-16 bg-white">
        <div className="container-page max-w-3xl prose prose-slate prose-lg max-w-none prose-headings:font-bold prose-h2:mt-10 prose-h2:mb-3 prose-h3:mt-6 prose-h3:mb-2 prose-p:text-ink/85 prose-li:text-ink/85">
          {post.content}
        </div>
        <div className="container-page max-w-3xl mt-12 flex flex-wrap gap-3">
          <Link to="/insights" className="btn-outline hover:bg-fog">More Insights</Link>
          <Link to="/job-seekers" className="btn-primary hover:bg-[#0a2340]">Submit Your Resume</Link>
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
    </SiteLayout>
  );
}
