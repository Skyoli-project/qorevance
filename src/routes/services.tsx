import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { TwoColList, EngagementTable } from "@/components/Blocks";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "IT Staffing Services: Contract, Contract to Hire, and Direct Hire | Qore Hire" },
      {
        name: "description",
        content:
          "Qore Hire's IT staffing services cover contract, contract to hire, direct hire, and managed staffing across software, data science and AI, cloud, and cybersecurity.",
      },
      { property: "og:title", content: "IT Staffing Services | Qore Hire" },
      {
        property: "og:description",
        content:
          "Contract, contract to hire, direct hire, and managed staffing across software, data, cloud, and cybersecurity.",
      },
      { property: "og:url", content: "https://qorehire.com/services" },
    ],
    links: [{ rel: "canonical", href: "https://qorehire.com/services" }],
  }),
  component: Services,
});

const engagements = [
  {
    title: "Contract Staffing",
    body: "You get a skilled technology professional for a defined period, and we handle the employment side of things. You manage the work.",
    ideal: "short term projects, seasonal workload spikes, and specialized work that does not need a permanent hire.",
  },
  {
    title: "Contract to Hire",
    body: "A candidate works with you on a contract basis first. If it is working after a set period, you convert them to a full time employee.",
    ideal: "teams that want proof before committing long term.",
  },
  {
    title: "Direct Hire",
    body: "We run the search, screening, and negotiation, and deliver a candidate ready for a permanent offer.",
    ideal: "roles where you need someone in for the long haul from day one.",
  },
  {
    title: "Managed Staffing",
    body: "For larger, multi role initiatives, we take on sourcing, onboarding, check ins, and reporting, as if we were part of your internal recruiting team.",
    ideal: "teams scaling several roles or standing up a new function quickly.",
  },
];

const specialties = [
  ["Software Development and Engineering", "We place full stack, front end, back end, and mobile engineers, from early stage startups building their first product to enterprise teams maintaining large platforms."],
  ["Data Science and AI/ML", "We source data engineers and machine learning engineers who can get a model into production, not just build one in a notebook."],
  ["Cloud and DevOps", "Our network includes AWS, Azure, and GCP certified engineers who design and run infrastructure at scale."],
  ["Cybersecurity", "We place SOC analysts, security engineers, and GRC specialists who can protect systems without slowing the business down."],
  ["IT Infrastructure and Networking", "We staff systems administrators and network engineers who keep the basics of your technology stack running."],
  ["Project and Program Management", "Our technical PMs and Scrum Masters bring structure to complicated initiatives without adding unnecessary process."],
  ["ERP and Enterprise Applications", "We place implementation and support specialists across SAP, Oracle, Workday, and Salesforce."],
  ["Quality Assurance and Testing", "From manual QA to automated and performance testing, we help you catch problems before your customers do."],
  ["Business Analysis", "Our business analysts translate what the business needs into requirements engineers can actually build."],
  ["Emerging Technology", "For blockchain, IoT, AR/VR, and other specialized work, we tap a smaller but active network of people working in these areas."],
];

function Services() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Services"
        title="Staffing Services for Technical Teams"
        intro="We work with companies that need technical talent and cannot afford to get the hire wrong. Below are the ways we engage and the roles we fill most often."
      />

      <section className="py-20 bg-white">
        <div className="container-page">
          <h2>Engagement Models</h2>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {engagements.map((e) => (
              <article key={e.title} className="card-surface">
                <h3>{e.title}</h3>
                <p className="mt-3 text-muted-foreground">{e.body}</p>
                <p className="mt-4 text-sm">
                  <span className="font-semibold text-navy">Ideal for:</span>{" "}
                  <span className="text-muted-foreground">{e.ideal}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-fog">
        <div className="container-page">
          <h2>Technical Specialties</h2>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {specialties.map(([title, body]) => (
              <article key={title} className="card-surface">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-md bg-navy/5 border border-navy/10 flex items-center justify-center text-cyan-brand font-bold shrink-0">
                    {title.charAt(0)}
                  </div>
                  <div>
                    <h3>{title}</h3>
                    <p className="mt-2 text-muted-foreground text-[15px]">{body}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-page text-center">
          <p className="text-lg text-ink">Not sure which model fits?</p>
          <Link to="/contact" className="btn-primary mt-5 hover:bg-[#0a2340]">
            Talk to a staffing specialist
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
