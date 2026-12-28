import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { useState } from "react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Recruiting & Staffing Questions | Corevance Global" },
      {
        name: "description",
        content:
          "Practical answers about IT recruiting, staffing arrangements, candidate assessment, search timing, and introducing your resume to Corevance Global.",
      },
      { property: "og:title", content: "Recruiting & Staffing Questions | Corevance Global" },
      { property: "og:description", content: "Practical answers about IT recruiting, staffing arrangements, candidate assessment, search timing, and introducing your resume to Corevance Global." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://corevanceglobal.com/faq" },
    ],
    links: [{ rel: "canonical", href: "https://corevanceglobal.com/faq" }],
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
    q: "What kind of work does Corevance Global recruit for?",
    a: "Our focus is technology: software engineering, cloud and DevOps, data and AI, cybersecurity, enterprise applications, infrastructure, testing, and delivery roles. Staffing needs can span healthcare, finance, commerce, software, manufacturing, and the public sector.",
  },
  {
    q: "Which staffing arrangement should I consider?",
    a: "Contract staffing supports a defined assignment. Contract to hire begins with a contract period and allows both sides to consider permanent employment. Direct hire recruits someone for a permanent position. Duration, responsibilities, and your team’s plans help determine the right approach.",
  },
  {
    q: "What affects the timing of a search?",
    a: "Timing depends on the required experience, compensation, location, working arrangement, and candidate availability. Discuss these details with your recruiter at the start and revisit them if the requirements change.",
  },
  {
    q: "Where are replacement terms explained?",
    a: "The written engagement agreement sets out any replacement terms and applicable conditions. Review it with your recruiter before beginning the search so you understand what is included.",
  },
  {
    q: "How is candidate experience assessed?",
    a: "Screening considers technical experience, work history, and the responsibilities of the role. Specialized requirements may involve additional technical review. Interviews give both the employer and the candidate a chance to explore the fit in more detail.",
  },
  {
    q: "Can I discuss remote, hybrid, or onsite work?",
    a: "Yes. Working arrangements are part of the conversation. Requirements vary by role and employer, so confirm expectations about location and attendance before moving ahead.",
  },


  {
    q: "What does introducing my resume mean?",
    a: "The For Job Seekers page lets you introduce your experience and preferences. A recruiter can contact you when there is a relevant opportunity. An introduction does not guarantee a current vacancy, interview, or offer of employment.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <SiteLayout>
      <PageHero
        eyebrow="FAQ"
        title="Questions before the next step."
        intro="Practical information about staffing arrangements, candidate assessment, and exploring a role with Corevance Global."
      />

      <section className="py-12 bg-background">
        <div className="container-page max-w-3xl">
          <div className="space-y-3 bg-background">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <button
                    id={`faq-question-${i}`}
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full text-left flex items-center justify-between gap-4 p-5 bg-fog hover:bg-accent"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                  >
                    <h3 className="text-base md:text-lg m-0">{f.q}</h3>
                    <span aria-hidden="true" className={`shrink-0 text-cyan-brand text-2xl leading-none transition-transform ${isOpen ? "rotate-45" : ""}`}>
                      +
                    </span>
                  </button>
                  <div id={`faq-answer-${i}`} role="region" aria-labelledby={`faq-question-${i}`} hidden={!isOpen} className="px-5 py-5 text-muted-foreground">{f.a}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
