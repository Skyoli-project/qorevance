import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { useState } from "react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "IT Staffing FAQs | Qore Hire" },
      {
        name: "description",
        content:
          "Answers to common questions about Qore Hire's IT staffing process, contract versus direct hire, screening, pricing, and how to apply for tech roles.",
      },
      { property: "og:title", content: "IT Staffing FAQs | Qore Hire" },
      { property: "og:description", content: "Common questions about IT staffing, screening, pricing, and applying." },
      { property: "og:url", content: "https://qorehire.com/faq" },
    ],
    links: [{ rel: "canonical", href: "https://qorehire.com/faq" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FAQ,
});

const faqs = [
  {
    q: "What industries and roles does Qore Hire specialize in?",
    a: "We focus only on technology roles: software development, cloud and DevOps, data science and AI, cybersecurity, infrastructure, and project management. Our clients span healthcare, finance, retail, SaaS, manufacturing, and the public sector.",
  },
  {
    q: "What is the difference between contract, contract to hire, and direct hire?",
    a: "Contract staffing brings someone on for a set period without adding headcount. Contract to hire lets you try someone out before offering full time employment. Direct hire means we run the whole search and hand you someone ready for a permanent role.",
  },
  {
    q: "How fast can you deliver a shortlist?",
    a: "Most clients see a shortlist within three to five business days after our first call, depending on how specific the role is and what the market looks like at the time.",
  },
  {
    q: "Do you offer a replacement guarantee?",
    a: "Yes, the terms are in your agreement. If a placement does not work out in that window, we find a replacement at no extra cost.",
  },
  {
    q: "What does your screening process actually check?",
    a: "We verify technical skill, confirm work history, and talk through fit before presenting anyone. For specialized roles we sometimes bring in an outside technical reviewer.",
  },
  {
    q: "Do you place remote, hybrid, and onsite roles?",
    a: "All three. We can help you figure out which makes sense given the role, your budget, and your location.",
  },
  {
    q: "What does it cost to work with Qore Hire?",
    a: "It depends on the engagement type. Contract and contract to hire roles are typically priced as a markup on the bill rate. Direct hire is a placement fee based on compensation. We will walk through exact numbers on your first call.",
  },
  {
    q: "How do I apply or submit my resume?",
    a: "Go to the For Job Seekers page and submit your resume, or apply to a specific listing. A recruiter will reach out if your background matches something open or coming up.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <SiteLayout>
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        intro="Straight answers about how we work, what we charge, and what to expect from our process."
      />

      <section className="py-12 bg-white">
        <div className="container-page max-w-3xl">
          <div className="divide-y divide-border border border-border rounded-lg bg-white">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full text-left flex items-center justify-between gap-4 p-5 hover:bg-fog"
                    aria-expanded={isOpen}
                  >
                    <h3 className="text-base md:text-lg m-0">{f.q}</h3>
                    <span className={`text-cyan-brand text-2xl leading-none transition-transform ${isOpen ? "rotate-45" : ""}`}>
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 -mt-1 text-muted-foreground">{f.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
